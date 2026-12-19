import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import { BASE_URL } from "@/lib/api"

/** بروكسي لـ POST /owner/courts (multipart) عشان التوكن يفضل على السيرفر والصور تعدّي حد الـ server actions. */
export async function POST(req: Request) {
  const token = (await cookies()).get("owner_token")?.value
  if (!token) {
    return NextResponse.json({ success: false, message: "يجب تسجيل الدخول أولاً." }, { status: 401 })
  }

  const form = await req.formData()
  const res = await fetch(`${BASE_URL}/api/owner/courts`, {
    method: "POST",
    headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
    body: form,
  })
  const body = await res
    .json()
    .catch(() => ({ success: false, message: "استجابة غير صالحة من السيرفر." }))
  return NextResponse.json(body, { status: res.status })
}
