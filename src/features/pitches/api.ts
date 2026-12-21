import { apiFetch, BASE_URL } from "@/lib/api"
import type { City, CourtFilters, Governorate, OwnerCourt, PitchesSearchParams } from "./types"

const API_PAGE_SIZE = 24
const MAX_API_PAGES = 20

async function fetchCourts(params: PitchesSearchParams, sportId: string | undefined, page: number) {
  const qs = new URLSearchParams({
    status: params.status || "all",
    per_page: String(API_PAGE_SIZE),
    page: String(page),
  })
  if (params.search) qs.set("search", params.search)
  if (sportId) qs.set("sport_id", sportId)


  const data = await apiFetch<OwnerCourt[] | { data: OwnerCourt[] }>(`/owner/courts?${qs}`)
  return Array.isArray(data) ? data : data.data
}


async function fetchAllCourts(params: PitchesSearchParams, sportId?: string) {
  const all = new Map<number, OwnerCourt>()
  for (let page = 1; page <= MAX_API_PAGES; page++) {
    const rows = await fetchCourts(params, sportId, page)
    const before = all.size
    for (const c of rows) all.set(c.id, c)
    if (rows.length === 0 || all.size === before) break
  }
  return [...all.values()]
}

export async function getOwnerCourts(params: PitchesSearchParams) {
  const ids = [...new Set((params.sports ?? "").split(",").filter(Boolean))]

 
  const lists = ids.length
    ? await Promise.all(ids.map((id) => fetchAllCourts(params, id)))
    : [await fetchAllCourts(params)]

  const merged = new Map<number, OwnerCourt>()
  for (const court of lists.flat()) merged.set(court.id, court)

  return [...merged.values()]
    .sort((a, b) => b.id - a.id)
    .map((c) => ({ ...c, image_url: fixImageUrl(c.image_url) }))
}


export function fixImageUrl(url: string | null) {
  if (!url) return null
  const origin = new URL(BASE_URL).origin
  let path = url
  try {
    const u = new URL(url)
    const local = u.hostname === "localhost" || u.hostname === "127.0.0.1"
    if (!local && u.hostname !== new URL(origin).hostname) return url
    path = u.pathname + u.search
  } catch {
   
  }
  return `${origin}/${path.replace(/\/{2,}/g, "/").replace(/^\//, "")}`
}

export function getCourtFilters() {
  return apiFetch<CourtFilters>("/user/courts/filters")
}

const rows = <T,>(d: T[] | { data: T[] }) => (Array.isArray(d) ? d : d.data)

export async function getGovernorates() {
  return rows(await apiFetch<Governorate[] | { data: Governorate[] }>("/user/governorates"))
}

export async function listCities(governorateId: number) {
  return rows(await apiFetch<City[] | { data: City[] }>(`/user/governorates/${governorateId}/cities`))
}

export function getOwnerCourt(id: number) {
  return apiFetch<import("./types").OwnerCourtDetails>(`/owner/courts/${id}`)
}
