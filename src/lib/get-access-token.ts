import "server-only";
import { headers } from "next/headers";
import { getToken } from "next-auth/jwt";

export async function getAccessToken() {
  const requestHeaders = await headers();

  const token = await getToken({
    req: {
      headers: requestHeaders,
    },
    secret: process.env.AUTH_SECRET,
  });

  return typeof token?.accessToken === "string"
    ? token.accessToken
    : null;
}