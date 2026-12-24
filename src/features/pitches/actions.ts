"use server"

import { revalidatePath } from "next/cache"
import { cookies } from "next/headers"
import { apiFetch, BASE_URL } from "@/lib/api"
import { listCities } from "./api"

export async function setCourtActive(id: number, isActive: boolean) {
  try {
    await apiFetch(`/owner/courts/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ is_active: isActive }),
    })
    revalidatePath("/owner/pitches")
    return { ok: true as const }
  } catch (e) {
    return { ok: false as const, message: e instanceof Error ? e.message : "تعذر تحديث الحالة" }
  }
}

export async function fetchCities(governorateId: number) {
  try {
    return await listCities(governorateId)
  } catch {
    return []
  }
}

// ---------- edit court ----------
type Result = { ok: true; status?: string } | { ok: false; message: string }

async function run(id: number, fn: () => Promise<{ status?: string } | void>): Promise<Result> {
  try {
    const data = await fn()
    revalidatePath(`/owner/pitches/${id}`)
    revalidatePath("/owner/pitches")
    return { ok: true, status: data?.status }
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "حدث خطأ غير متوقع" }
  }
}

const send = (path: string, method: string, body?: unknown) =>
  apiFetch<{ status?: string }>(path, { method, ...(body ? { body: JSON.stringify(body) } : {}) })

export async function updateCourt(id: number, body: Record<string, unknown>) {
  return run(id, () => send(`/owner/courts/${id}`, "PATCH", body))
}

export async function updateSchedule(id: number, body: Record<string, unknown>) {
  return run(id, () => send(`/owner/courts/${id}/schedule`, "PUT", body))
}

export async function setPrimaryImage(id: number, mediaId: number) {
  return run(id, () => send(`/owner/courts/${id}/images/${mediaId}/primary`, "PATCH"))
}

export async function deleteImage(id: number, mediaId: number) {
  return run(id, () => send(`/owner/courts/${id}/images/${mediaId}`, "DELETE"))
}


export async function uploadImage(id: number, formData: FormData) {
  return run(id, async () => {
    const token = (await cookies()).get("owner_token")?.value
    const res = await fetch(`${BASE_URL}/api/owner/courts/${id}/images`, {
      method: "POST",
      cache: "no-store",
      headers: { Accept: "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: formData,
    })
    const body = await res.json().catch(() => null)
    if (!res.ok || !body?.success) throw new Error(body?.message ?? "تعذر رفع الصورة")
  })
}
export async function updateVenueName(courtId: number, venueId: number, name: string) {
  return run(courtId, () => send(`/owner/venues/${venueId}/profile`, "PATCH", { name }))
}