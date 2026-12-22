
import "server-only";
import { getAccessToken } from "@/lib/get-access-token";
import type {
  DashboardParams,
  DashboardResponse,
} from "../types/dashboard.types";

export async function getOwnerDashboard({
  from,
  to,
}: DashboardParams): Promise<DashboardResponse> {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    throw new Error("Unauthorized");
  }

  const params = new URLSearchParams({ from, to });

  const response = await fetch(
    `${process.env.API}/api/owner/dashboard?${params.toString()}`,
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
    throw new Error(result.message || "Failed to fetch dashboard");
  }

  return result;
}
