
"use client"

import { useRef, useState, useTransition } from "react"
import Image from "next/image"
import { CalendarDays, Camera, MapPin, SquarePen, Star } from "lucide-react"

import defaultAvatar from "@/assets/owner.svg"
import defaultCover from "@/assets/image 387.svg"

import {
  uploadAvatarAction,
  uploadCoverAction,
} from "../actions/profile.actions"

import type { PitchProfile } from "../types"

export function ProfileHeaderCard({ profile }: { profile: PitchProfile }) {
  const [avatar, setAvatar] = useState(profile.avatar)
  const [cover, setCover] = useState(profile.cover)
  const [isPending, startTransition] = useTransition()

  const avatarInputRef = useRef<HTMLInputElement>(null)
  const coverInputRef = useRef<HTMLInputElement>(null)

  function handleUpload(
    file: File,
    type: "avatar" | "cover"
  ) {
    const formData = new FormData()
    formData.append("image", file)

    startTransition(async function () {
      try {
        if (type === "avatar") {
          const imageUrl = await uploadAvatarAction(formData)
          setAvatar(imageUrl)
        } else {
          const imageUrl = await uploadCoverAction(formData)
          setCover(imageUrl)
        }
      } catch (error) {
        console.error("Image upload failed:", error)
      }
    })
  }

  return (
    <section className="overflow-hidden rounded-md border border-line-strong bg-card">
      <div className="relative h-51">
        <Image
          src={cover || defaultCover}
          alt=""
          fill
          sizes="(min-width: 1024px) 1129px, 100vw"
          className="object-cover"
        />

        <input
          ref={coverInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={function (event) {
            const file = event.target.files?.[0]
            if (file) handleUpload(file, "cover")
            event.target.value = ""
          }}
        />

        <button
          type="button"
          disabled={isPending}
          onClick={function () {
            coverInputRef.current?.click()
          }}
          className="absolute end-5 bottom-0 flex h-11.75 min-w-63 items-center justify-center gap-2 rounded-xl bg-[#10b981] px-6 text-sm font-medium text-white shadow-lg shadow-[#10b981]/25 transition-colors hover:bg-[#0ea371] disabled:opacity-50"
        >
          تعديل الغلاف
          <SquarePen className="size-4" aria-hidden />
        </button>
      </div>

      <div className="relative px-5.5 pt-30 pb-7 md:pt-8 md:ps-50">
        <div className="absolute -top-11.5 start-5.5 size-37.5">
          <Image
            src={avatar || defaultAvatar}
            alt={profile.name}
            width={150}
            height={150}
            className="size-full rounded-full border-[6px] border-[#58b34e] object-cover"
          />

          <input
            ref={avatarInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={function (event) {
              const file = event.target.files?.[0]
              if (file) handleUpload(file, "avatar")
              event.target.value = ""
            }}
          />

          <button
            type="button"
            disabled={isPending}
            onClick={function () {
              avatarInputRef.current?.click()
            }}
            aria-label="تغيير الصورة الشخصية"
            className="absolute start-0 bottom-0 grid size-9.5 place-items-center rounded-full bg-white text-background shadow-md transition-colors hover:bg-ink disabled:opacity-50"
          >
            <Camera className="size-5" aria-hidden />
          </button>
        </div>

        <div className="flex max-w-128.5 flex-col gap-3">
          <h2 className="text-title font-semibold text-ink-strong">
            {profile.name}
          </h2>

          <p className="flex flex-wrap items-center gap-5 text-base text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-5" aria-hidden />
              {profile.location}
            </span>

            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-5" aria-hidden />
              انضم {profile.joinedAt}
            </span>
          </p>
        </div>

        <dl className="mt-9 flex flex-wrap gap-x-40 gap-y-6">
          {profile.stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center gap-4">
              <dt className="text-lg font-medium text-ink-strong">
                {stat.label}
              </dt>

              <dd className="flex items-center gap-2 text-heading-4 text-ink-soft">
                {stat.withStar && (
                  <Star className="size-7 text-success" aria-hidden />
                )}
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
