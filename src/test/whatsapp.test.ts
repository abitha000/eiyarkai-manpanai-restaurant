import { describe, expect, it } from "vitest";
import {
  bookingSchema,
  buildBookingMessage,
  buildOrderMessage,
  GUEST_OPTIONS,
  TIME_SLOTS,
  waLink,
} from "@/lib/whatsapp";
import { MENU } from "@/lib/menu-data";

const valid = {
  name: "Karthik Raja",
  phone: "+91 98765 43210",
  date: "2026-12-25",
  time: "7:30 PM",
  guests: "6",
  dining: "Family Seating" as const,
  notes: "Window table",
};

describe("WhatsApp booking", () => {
  it("offers time slots from 11:30 AM to 9:30 PM", () => {
    expect(TIME_SLOTS[0]).toBe("11:30 AM");
    expect(TIME_SLOTS.at(-1)).toBe("9:30 PM");
    expect(TIME_SLOTS).toContain("12:00 PM");
  });

  it("offers 1 to 20+ guests", () => {
    expect(GUEST_OPTIONS[0]).toBe("1");
    expect(GUEST_OPTIONS.at(-1)).toBe("20+");
  });

  it("sends messages to the restaurant's WhatsApp number", () => {
    expect(waLink("a b")).toBe("https://wa.me/919994447599?text=a%20b");
  });

  it("puts every booking detail in the message", () => {
    const msg = buildBookingMessage(bookingSchema("2026-12-21").parse(valid));
    for (const part of ["Karthik Raja", "+91 98765 43210", "25 December 2026", "7:30 PM", "Guests: 6", "Family Seating", "Window table"]) {
      expect(msg).toContain(part);
    }
  });

  it("rejects a missing name, a bad phone number and a past date", () => {
    const schema = bookingSchema("2026-12-21");
    expect(schema.safeParse({ ...valid, name: "" }).success).toBe(false);
    expect(schema.safeParse({ ...valid, phone: "abc" }).success).toBe(false);
    expect(schema.safeParse({ ...valid, date: "2026-12-20" }).success).toBe(false);
    expect(schema.safeParse({ ...valid, notes: "" }).success).toBe(true);
  });
});

describe("WhatsApp order", () => {
  it("lists items with quantities and totals priced items only", () => {
    const msg = buildOrderMessage([
      { name: "Chicken Biriyani", price: 220, qty: 2 },
      { name: "Mutton Pallipalayam", price: null, qty: 1 },
    ]);
    expect(msg).toContain("1. Chicken Biriyani × 2 – ₹440");
    expect(msg).toContain("2. Mutton Pallipalayam × 1 – price on request");
    expect(msg).toContain("Total: ₹440");
  });
});

describe("menu", () => {
  it("carries the menu card prices", () => {
    const price = (n: string) => MENU.find((m) => m.name === n)?.price;
    expect(price("Chicken Biriyani")).toBe(220);
    expect(price("Special Mutton Biriyani")).toBe(280);
    expect(price("Eiyarkai Fried Chicken")).toBe(330);
    expect(price("Veg Kadaai")).toBe(230);
    expect(price("Crab Soup")).toBe(110);
    expect(MENU).toHaveLength(125);
  });
});
