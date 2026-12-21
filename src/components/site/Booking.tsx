import { useEffect, useState, type FormEvent } from "react";
import { CalendarCheck, Clock, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { bookingSchema, buildBookingMessage, BUSINESS, DINING_OPTIONS, GUEST_OPTIONS, TIME_SLOTS, todayISO, waLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Field = "name" | "phone" | "date" | "time" | "guests" | "dining" | "notes";
const EMPTY: Record<Field, string> = { name: "", phone: "", date: "", time: "", guests: "", dining: "", notes: "" };

export function Booking() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [today, setToday] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => setToday(todayISO()), []);

  const set = (field: Field) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors(({ [field]: _removed, ...rest }) => rest);
    setSent(false);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = bookingSchema(todayISO()).safeParse(values);
    if (!result.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as Field | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSent(true);
    window.open(waLink(buildBookingMessage(result.data)), "_blank", "noopener,noreferrer");
  };

  const err = (f: Field) =>
    errors[f] ? (
      <p role="alert" className="mt-1.5 text-xs font-medium text-destructive">
        {errors[f]}
      </p>
    ) : null;

  const field = "h-12 rounded-xl bg-background text-base";

  return (
    <section id="reserve" className="relative overflow-hidden bg-secondary py-20 text-secondary-foreground sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Reserve a Table</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl md:text-5xl">Book your table on WhatsApp</h2>
          <p className="mt-5 leading-relaxed text-secondary-foreground/80">
            Fill in your details and we will open WhatsApp with your booking ready to send. We reply there to confirm
            your table.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Clock className="size-5 shrink-0 text-gold" /> Open daily · 11:00 AM – 10:00 PM
            </li>
            <li className="flex items-center gap-3">
              <CalendarCheck className="size-5 shrink-0 text-gold" /> Clay pot specials need to be ordered in advance
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-5 shrink-0 text-gold" />
              <a href={`tel:${BUSINESS.phoneTel}`} className="underline-offset-4 hover:underline">
                {BUSINESS.phoneDisplay}
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form
            noValidate
            onSubmit={onSubmit}
            aria-label="Table booking"
            className="rounded-3xl bg-card p-5 text-card-foreground shadow-2xl sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="bk-name">Full Name</Label>
                <Input id="bk-name" autoComplete="name" maxLength={80} value={values.name} onChange={(e) => set("name")(e.target.value)} className={`mt-2 ${field}`} placeholder="Your name" />
                {err("name")}
              </div>
              <div>
                <Label htmlFor="bk-phone">Phone Number</Label>
                <Input id="bk-phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={17} value={values.phone} onChange={(e) => set("phone")(e.target.value)} className={`mt-2 ${field}`} placeholder="98765 43210" />
                {err("phone")}
              </div>
              <div>
                <Label htmlFor="bk-date">Date of Visit</Label>
                <Input id="bk-date" type="date" min={today || undefined} value={values.date} onChange={(e) => set("date")(e.target.value)} className={`mt-2 ${field}`} />
                {err("date")}
              </div>
              <div>
                <Label htmlFor="bk-time">Time Slot</Label>
                <Select value={values.time} onValueChange={set("time")}>
                  <SelectTrigger id="bk-time" className={`mt-2 ${field}`}>
                    <SelectValue placeholder="Choose a time" />
                  </SelectTrigger>
                  <SelectContent className="max-h-72">
                    {TIME_SLOTS.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {err("time")}
              </div>
              <div>
                <Label htmlFor="bk-guests">Number of Guests</Label>
                <Select value={values.guests} onValueChange={set("guests")}>
                  <SelectTrigger id="bk-guests" className={`mt-2 ${field}`}>
                    <SelectValue placeholder="How many?" />
                  </SelectTrigger>
                  <SelectContent className="max-h-72">
                    {GUEST_OPTIONS.map((g) => (
                      <SelectItem key={g} value={g}>
                        {g} {g === "1" ? "guest" : "guests"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {err("guests")}
              </div>
              <div>
                <Label htmlFor="bk-dining">Dining Preference</Label>
                <Select value={values.dining} onValueChange={set("dining")}>
                  <SelectTrigger id="bk-dining" className={`mt-2 ${field}`}>
                    <SelectValue placeholder="Choose seating" />
                  </SelectTrigger>
                  <SelectContent>
                    {DINING_OPTIONS.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {err("dining")}
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="bk-notes">Special Requests / Pre-order notes (optional)</Label>
                <Textarea id="bk-notes" rows={3} maxLength={500} value={values.notes} onChange={(e) => set("notes")(e.target.value)} className="mt-2 rounded-xl bg-background text-base" placeholder="Birthday, pre-order a clay pot special, high chair…" />
                {err("notes")}
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-4 text-base font-semibold text-whatsapp-foreground transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="size-5" />
              Confirm Booking on WhatsApp
            </button>
            <p className="mt-3 text-center text-xs text-muted-foreground" role="status">
              {sent
                ? "WhatsApp has opened with your booking. Press send there to complete it."
                : "Your booking is confirmed once we reply on WhatsApp."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
