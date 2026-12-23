import "server-only";

import { getAccessToken } from "@/lib/get-access-token";
import type { OwnerProfileResponse, UpdateOwnerProfilePayload } from "../types/profile.types";

export async function getOwnerProfile(): Promise<OwnerProfileResponse> {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    throw new Error("Unauthorized");
  }

  const response = await fetch(
    `${process.env.API}/api/owner/profile`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch owner profile");
  }

  return result;
}



export async function uploadOwnerAvatar(image: File) {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    throw new Error("Unauthorized");
  }

  const formData = new FormData();
  formData.append("image", image);

  const response = await fetch(
    `${process.env.API}/api/owner/profile/avatar`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
      body: formData,
      cache: "no-store",
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to upload avatar");
  }

  return result;
}

export async function uploadOwnerCover(image: File) {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    throw new Error("Unauthorized");
  }

  const formData = new FormData();
  formData.append("image", image);

  const response = await fetch(
    `${process.env.API}/api/owner/profile/cover`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
      body: formData,
      cache: "no-store",
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to upload cover");
  }

  return result;
}

export async function updateOwnerProfile(
  payload: UpdateOwnerProfilePayload
) {
  const accessToken = await getAccessToken()

  if (!accessToken) {
    throw new Error("Unauthorized")
  }

  const response = await fetch(
    `${process.env.API}/api/owner/profile`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    }
  )

  const result = await response.json()

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update owner profile")
  }

  return result
}