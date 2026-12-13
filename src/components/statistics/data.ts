export type Stat = {
  id: string;
  label: string;
  value: string;
  unit?: string;
  change: string;
  trend: "up" | "down";
  icon: "users" | "venues" | "bookings" | "revenue";
};

export const STATS: Stat[] = [
  { id: "users", label: "إجمالي المستخدمين", value: "2,450", change: "+15.8% عن الشهر الماضي", trend: "up", icon: "users" },
  { id: "venues", label: "إجمالي الملاعب", value: "850", change: "+12% عن الشهر الماضي", trend: "up", icon: "venues" },
  { id: "bookings", label: "إجمالي الحجوزات", value: "4,876", change: "+20% عن الشهر الماضي", trend: "up", icon: "bookings" },
  { id: "revenue", label: "إجمالي الإيرادات", value: "100,000", unit: "ج.م", change: "+10% عن الشهر الماضي", trend: "up", icon: "revenue" },
];

export const BOOKINGS_TREND = {
  total: "2,450",
  growth: "+15.8%",
  labels: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
  values: [120, 180, 150, 260, 210, 330, 280, 390, 340, 300, 420, 380],
};

export const SPORT_SHARE = {
  total: "4,820",
  items: [
    { label: "كرة قدم", value: 48, stroke: "stroke-lime", dot: "bg-lime" },
    { label: "البادل", value: 18, stroke: "stroke-brand-bright", dot: "bg-brand-bright" },
    { label: "التنس", value: 14, stroke: "stroke-brand", dot: "bg-brand" },
    { label: "كرة السلة", value: 9, stroke: "stroke-orange-500", dot: "bg-orange-500" },
    { label: "أخرى", value: 11, stroke: "stroke-ink-soft", dot: "bg-ink-soft" },
  ],
};

export const TOP_VENUES = [
  { name: "ملاعب جول القاهرة", bookings: 420 },
  { name: "بادل بوينت", bookings: 340 },
  { name: "نادي النخيل", bookings: 250 },
  { name: "أرينا سبورتس", bookings: 190 },
];