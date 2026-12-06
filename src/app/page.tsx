import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Yalla Nallab",
}

export default function HomePage() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">Yalla Nallab</h1>
    </main>
  )
}
