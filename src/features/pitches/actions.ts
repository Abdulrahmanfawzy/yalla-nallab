"use server"

import { revalidatePath } from "next/cache"
import { apiFetch } from "@/lib/api"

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
