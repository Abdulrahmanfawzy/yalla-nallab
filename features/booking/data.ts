import type { Booking } from "./types"

export const bookings: Booking[] = [
  {
    id: "1",
    code: "BK-4821",
    bookingType: "group",
    userName: "زينة عصام",
    sport: "البادل",
    startAt: "2026-05-20T20:00",
    durationMinutes: 90,
    amount: 250,
    deposit: 75,
    paymentMethod: "card",
    status: "completed",
    createdAt: "2026-05-18T16:15",
    venueName: "بادل زون",
    venueAddress: "التجمع الخامس، القاهرة",
    venueImage: "",
  },
  {
    id: "2",
    code: "BK-4822",
    bookingType: "individual",
    userName: "زينة عصام",
    sport: "البادل",
    startAt: "2026-05-20T20:00",
    durationMinutes: 60,
    amount: 120,
    deposit: 40,
    paymentMethod: "instapay",
    status: "completed",
    createdAt: "2026-05-18T17:00",
    venueName: "بادل بوينت",
    venueAddress: "حي الجامعة، المنصورة",
    venueImage: "",
  },
  {
    id: "3",
    code: "BK-4823",
    bookingType: "individual",
    userName: "زينة عصام",
    sport: "التنس",
    startAt: "2026-05-04T15:00",
    durationMinutes: 120,
    amount: 250,
    deposit: 80,
    paymentMethod: "cash",
    status: "completed",
    createdAt: "2026-05-02T12:30",
    venueName: "ملعب النخبة",
    venueAddress: "منطقة الاستاد، طنطا",
    venueImage: "",
  },
  {
    id: "4",
    code: "BK-4824",
    bookingType: "group",
    userName: "زينة عصام",
    sport: "كرة القدم",
    startAt: "2026-05-05T12:00",
    durationMinutes: 120,
    amount: 200,
    deposit: 60,
    paymentMethod: "instapay",
    status: "pending",
    createdAt: "2026-05-03T09:45",
    venueName: "جرين سبورت",
    venueAddress:
      "التجمع الخامس، شارع التسعين الشمالي، القاهرة الجديدة",
    venueImage: "",
  },
  {
    id: "5",
    code: "BK-4825",
    bookingType: "individual",
    userName: "زينة عصام",
    sport: "كرة القدم",
    startAt: "2026-05-02T17:00",
    durationMinutes: 60,
    amount: 250,
    deposit: 75,
    paymentMethod: "cash",
    status: "cancelled",
    createdAt: "2026-04-30T18:20",
    venueName: "ملعب النخبة",
    venueAddress: "منطقة الاستاد، طنطا",
    venueImage: "",
  },
]


const base = bookings.slice()
for (let i = base.length; i < 22; i++) {
  const src = base[i % 5]
  bookings.push({
    ...src,
    id: String(i + 1),
    code: `BK-${4821 + i}`,
  })
}


export const bookingStats = {
  total: 8450,
  completed: 6420,
  cancelled: 580,
  totalValue: 25000,
}