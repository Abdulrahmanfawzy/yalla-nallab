import type { ProfileStat } from "../types"
import type { OwnerProfile } from "../types/profile.types"
import type { PitchProfile } from "../types"
export const profileStats: ProfileStat[] = [
  { id: "pitches", label: "إجمالي الملاعب", value: "1" },
  { id: "bookings", label: "إجمالي الحجوزات", value: "1,200" },
  { id: "rating", label: "متوسط التقييم", value: "4.5", withStar: true },
]


function getImageUrl(url: string | null) {
  if (!url) return null;

  return url.replace(
    "http://localhost:8000",
    process.env.API!
  );
}

export function mapOwnerProfile(owner: OwnerProfile): PitchProfile {
  return {
    name: owner.name,
    location: [
      owner.location?.city,
      owner.location?.governorate,
    ]
      .filter(Boolean)
      .join("، ") || owner.address_line || "",

    joinedAt: new Intl.DateTimeFormat("ar-EG", {
      dateStyle: "long",
    }).format(new Date(owner.joined_at)),

   avatar: getImageUrl(owner.avatar_url),
cover: getImageUrl(owner.cover_url),
    stats: profileStats,
  }
}

