"use server"

import {
  uploadOwnerAvatar,
  uploadOwnerCover,
  updateOwnerProfile,
} from "../api/profile.api"

import type { UpdateOwnerProfilePayload } from "../types/profile.types"
export async function uploadAvatarAction(formData: FormData) {
  const image = formData.get("image")

  if (!(image instanceof File)) {
    throw new Error("Please select an image")
  }

  const result = await uploadOwnerAvatar(image)

  return result.data.owner.avatar_url
}

export async function uploadCoverAction(formData: FormData) {
  const image = formData.get("image")

  if (!(image instanceof File)) {
    throw new Error("Please select an image")
  }

  const result = await uploadOwnerCover(image)

  return result.data.owner.cover_url
}

export async function updateOwnerProfileAction(
  payload: UpdateOwnerProfilePayload
) {
  const result = await updateOwnerProfile(payload)

  return result.data.owner
}