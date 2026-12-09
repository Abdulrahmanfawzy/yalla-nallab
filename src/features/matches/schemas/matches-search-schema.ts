import { z } from "zod"

/**
 * بنتحقق من الـ query string بـ zod: أي قيمة غلط (?page=abc) بترجع للقيمة الافتراضية
 * بدل ما الصفحة تكسر. (zod v4: .catch(default))
 */
export const matchesSearchSchema = z.object({
  tab: z.enum(["matches", "teams", "requests"]).catch("matches"),
  q: z.string().trim().catch(""),
  page: z.coerce.number().int().min(1).catch(1),
  // pageSize: z.coerce.number().int().min(1).max(50).catch(5),
  pageSize: z.coerce.number().int().positive().catch(5).default(5),
})

export type MatchesSearch = z.infer<typeof matchesSearchSchema>
