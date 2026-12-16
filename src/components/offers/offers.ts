export type OfferStatus = "active" | "limited" | "expired"

export type Offer = {
  id: number
  court: string
  title: string
  code: string
  discount: string
  uses: number
  date: string
  status: OfferStatus
  enabled: boolean
}

export const OFFERS: Offer[] = [
  { id: 1, court: "كل الملاعب", title: "خصم أول حجز", code: "PADEL10", discount: "20%", uses: 120, date: "1-13 ديسمبر", status: "active", enabled: true },
  { id: 2, court: "ملاعب الكامل", title: "عرض الباتل", code: "PADEL10", discount: "10%", uses: 0, date: "5-30 ديسمبر", status: "active", enabled: true },
  { id: 3, court: "ملعب التجمع", title: "الجمعة البيضاء", code: "WEEKEND50", discount: "50%", uses: 76, date: "30-1 نوفمبر", status: "limited", enabled: false },
  { id: 4, court: "كل الملاعب", title: "عرض نهاية الأسبوع", code: "SF30", discount: "30%", uses: 340, date: "24-26 نوفمبر", status: "expired", enabled: false },
  { id: 5, court: "كل الملاعب", title: "خصم الأصدقاء", code: "SF30", discount: "30%", uses: 340, date: "24-26 نوفمبر", status: "active", enabled: false },
]