import { getAccessToken } from "@/lib/get-access-token"
import { NextResponse } from "next/server"

import { BASE_URL } from "@/lib/api"


export async function POST(req: Request) {
  const token = await getAccessToken()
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
