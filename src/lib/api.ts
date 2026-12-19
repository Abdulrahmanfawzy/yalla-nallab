import { cookies } from "next/headers"

export const BASE_URL = process.env.BASE_URL ?? "https://yalla.nelaab.huma-volve.com"

type ApiEnvelope<T> = { success: boolean; message: string; data: T }

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message)
  }
}

/** fetch للسيرفر فقط: بيقرأ التوكن من cookie اسمه owner_token ويرجّع data من الـ envelope. */
export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = (await cookies()).get("owner_token")?.value

  const res = await fetch(`${BASE_URL}/api${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  })

  const body = (await res.json().catch(() => null)) as ApiEnvelope<T> | null
  if (!res.ok || !body?.success) {
    throw new ApiError(body?.message ?? "حدث خطأ غير متوقع", res.status)
  }
  return body.data
}
