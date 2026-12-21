import { z } from "zod";

export const BUSINESS = {
  name: "Eiyarkai Manpanai Unavagam",
  tamilName: "இயற்கை மண்பானை உணவகம்",
  tagline: "Authentic Traditional Flavors, Cooked in Clay Pots",
  address: "Bypass Road, behind Gowri Theater, Komarapalayam, Tamil Nadu 638183, India",
  phoneDisplay: "+91 99944 47599",
  phoneTel: "+919994447599",
  whatsapp: "919994447599",
  hours: "Monday – Sunday, 11:00 AM – 10:00 PM",
  mapsQuery:
    "Eiyarkai Manpanai Unavagam, Bypass Road, behind Gowri Theater, Komarapalayam, Tamil Nadu 638183",
} as const;

export const GREETING = "Hi Eiyarkai Manpanai Unavagam! I would like to book a table.";

export function waLink(text: string): string {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
}

function fmtTime(minutes: number): string {
  const h24 = Math.floor(minutes / 60);
  const m = minutes % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${m.toString().padStart(2, "0")} ${h24 < 12 ? "AM" : "PM"}`;
}

/** Every half hour from 11:30 AM to 9:30 PM. */
export const TIME_SLOTS: string[] = Array.from({ length: 21 }, (_, i) => fmtTime(11 * 60 + 30 + i * 30));

export const GUEST_OPTIONS: string[] = [...Array.from({ length: 20 }, (_, i) => String(i + 1)), "20+"];

export const DINING_OPTIONS = ["Family Seating", "AC Hall", "Normal Dining"] as const;

export function todayISO(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function bookingSchema(today: string) {
  return z.object({
    name: z.string().trim().min(2, "Please enter your full name").max(80, "Name is too long"),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9][0-9\s-]{8,15}$/, "Please enter a valid phone number"),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date")
      .refine((d) => d >= today, "Please choose today or a later date"),
    time: z.string().refine((t) => TIME_SLOTS.includes(t), "Please choose a time slot"),
    guests: z.string().refine((g) => GUEST_OPTIONS.includes(g), "Please choose the number of guests"),
    dining: z.enum(DINING_OPTIONS, { message: "Please choose a dining preference" }),
    notes: z.string().trim().max(500, "Please keep notes under 500 characters"),
  });
}

export type Booking = z.infer<ReturnType<typeof bookingSchema>>;

function fmtDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function buildBookingMessage(b: Booking): string {
  const lines = [
    `*Table Booking Request – ${BUSINESS.name}*`,
    "",
    `Name: ${b.name}`,
    `Phone: ${b.phone}`,
    `Date: ${fmtDate(b.date)}`,
    `Time: ${b.time}`,
    `Guests: ${b.guests}`,
    `Dining preference: ${b.dining}`,
  ];
  if (b.notes) lines.push(`Special requests: ${b.notes}`);
  lines.push("", "Please confirm my booking. Thank you!");
  return lines.join("\n");
}

export type OrderLine = { name: string; price: number | null; qty: number };

export function orderTotal(lines: OrderLine[]): number {
  return lines.reduce((sum, l) => sum + (l.price ?? 0) * l.qty, 0);
}

export function buildOrderMessage(lines: OrderLine[]): string {
  const out = [`Hi ${BUSINESS.name}! I would like to order / inquire about:`, ""];
  lines.forEach((l, i) => {
    const amount = l.price === null ? "price on request" : `₹${l.price * l.qty}`;
    out.push(`${i + 1}. ${l.name} × ${l.qty} – ${amount}`);
  });
  out.push("", `Total: ₹${orderTotal(lines)}`);
  if (lines.some((l) => l.price === null)) out.push("(Pre-order items are not included in the total.)");
  return out.join("\n");
}

export function buildDishInquiry(name: string): string {
  return `Hi ${BUSINESS.name}! I would like to know more about "${name}".`;
}
