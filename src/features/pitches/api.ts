import { apiFetch, BASE_URL } from "@/lib/api"
import type { CourtFilters, OwnerCourt, PitchesSearchParams } from "./types"

export async function getOwnerCourts(params: PitchesSearchParams) {
  const qs = new URLSearchParams({
    status: params.status || "all",
    per_page: "24",
    page: params.page || "1",
  })
  if (params.search) qs.set("search", params.search)
  if (params.sport_id) qs.set("sport_id", params.sport_id)

  // الـ API بيرجّع array مباشرة، ونحمي نفسنا لو اتفعّل الـ pagination (data.data)
  const data = await apiFetch<OwnerCourt[] | { data: OwnerCourt[] }>(`/owner/courts?${qs}`)
  const courts = Array.isArray(data) ? data : data.data
  return courts.map((c) => ({ ...c, image_url: fixImageUrl(c.image_url) }))
}

/**
 * بيوحّد روابط الصور: لو الرابط نسبي أو على localhost أو على نفس السيرفر
 * بنبنيه من BASE_URL ونشيل أي // زيادة في المسار. أي رابط خارجي بيفضل زي ما هو.
 */
function fixImageUrl(url: string | null) {
  if (!url) return null
  const origin = new URL(BASE_URL).origin
  let path = url
  try {
    const u = new URL(url)
    const local = u.hostname === "localhost" || u.hostname === "127.0.0.1"
    if (!local && u.hostname !== new URL(origin).hostname) return url
    path = u.pathname + u.search
  } catch {
    // رابط نسبي (مثلاً storage/courts/x.svg) فنكمل عليه كمسار
  }
  return `${origin}/${path.replace(/\/{2,}/g, "/").replace(/^\//, "")}`
}

export function getCourtFilters() {
  return apiFetch<CourtFilters>("/user/courts/filters")
}
