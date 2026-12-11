import { z } from "zod"

import { PERIODS } from "@/features/payments/schemas/payments-search-schema"

// نفس باراميترات صفحة المدفوعات (q / page / pageSize / period)
export const refundsSearchSchema = z.object({
  q: z.string().trim().catch(""),
  page: z.coerce.number().int().min(1).catch(1),
  pageSize: z.coerce.number().int().min(1).max(50).catch(5),
  period: z.enum(PERIODS).catch("today"),
})
