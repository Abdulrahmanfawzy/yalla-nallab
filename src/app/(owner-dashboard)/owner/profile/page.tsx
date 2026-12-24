import type { Metadata } from "next"

import { StatsGrid } from "@/features/dashboard/components/stats-grid"
import { BookingsSection } from "@/features/owner-profile/components/bookings-section"
import { ClubInfoForm } from "@/features/owner-profile/components/club-info-form"
import { PeakHoursCard } from "@/features/owner-profile/components/peak-hours-card"

import { ownerProfileStats } from "@/features/owner-profile/mocks/stats"
import { RevenueCard } from "@/features/owner-profile/components/revenue-chart"
import { ownerBookings } from "@/features/owner-profile/mocks/booking"
import { clubInfoDefaults, workingDays } from "@/features/owner-profile/mocks/clubs"
import { ProfileHeaderCard } from "@/features/owner-profile/components/profile-header"
import { getOwnerProfile } from "@/features/owner-profile/api/profile.api"
import { mapOwnerProfile } from "@/features/owner-profile/mocks/profile"

export const metadata: Metadata = { title: "الملف الشخصي | يلا نلعب" }

export default async function OwnerProfilePage() {
  const profileResponse = await getOwnerProfile()
    const owner = profileResponse.data.owner

const profile = mapOwnerProfile(profileResponse.data.owner)
 const defaultClubInfo = {
    ...clubInfoDefaults,
    name: owner.name,
    phone: owner.phone,
    email: owner.email,
    address: owner.address_line ?? "",
  }

  return (
    <>

    <div className="flex flex-col gap-6">
         
          <ProfileHeaderCard  profile={profile} />
      <StatsGrid stats={ownerProfileStats} />

      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueCard />
        <PeakHoursCard />
      </div>

      <BookingsSection bookings={ownerBookings} />

      <ClubInfoForm 
          defaultValues={defaultClubInfo}
        workingDays={workingDays}
        owner={{
          username: owner.username,
          bio: owner.bio,
        }}
       />

    </div>
   
    </>
  )
}