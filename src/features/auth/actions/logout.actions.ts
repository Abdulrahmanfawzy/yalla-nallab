"use server";

import { headers } from "next/headers";
import { signOut } from "@/auth";
import { logoutOwner } from "../api/auth.api";
import { getAccessToken } from "@/lib/get-access-token";

export async function logoutOwnerAction() {
  const requestHeaders = await headers();

  const accessToken = await getAccessToken();

  try {
    if (typeof accessToken === "string") {
      await logoutOwner(accessToken);
    }
  } catch (error) {
    console.error("logout failed:", error);
  }

  await signOut({ redirectTo: "/login" });
}