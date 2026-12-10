import { z } from "zod"

export const PERIODS = ["today", "week", "month"] as const
export type Period = (typeof PERIODS)[number]

export const paymentsSearchSchema = z.object({
  q: z.string().trim().catch(""),
  page: z.coerce.number().int().min(1).catch(1),
  pageSize: z.coerce.number().int().min(1).max(50).catch(5),
  period: z.enum(PERIODS).catch("today"),
})