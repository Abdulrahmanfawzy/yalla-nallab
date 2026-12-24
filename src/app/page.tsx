import type { Metadata } from "next"
import { redirect } from "next/navigation";
export const metadata: Metadata = {
  title: "Yalla Nallab",
}

export default function HomePage() {
  return (
    redirect("/login")
  )
}
