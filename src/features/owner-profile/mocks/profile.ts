import avatar from "@/assets/owner.svg"
import cover from "@/assets/image 387.svg"

import type { PitchProfile } from "../types"

export const pitchProfile: PitchProfile = {
  name: "نادي النصر لكرة القدم",
  location: "القاهرة, العباسية",
  joinedAt: "10 أكتوبر 2026",
  verified: true,
  cover,
  avatar,
  stats: [
    { id: "pitches", label: "اجمالى الملاعب", value: "1" },
    { id: "bookings", label: "اجمالى الحجوزات", value: "1,200" },
    { id: "rating", label: "متوسط التقييم", value: "4,5", withStar: true },
  ],
}