import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import logo from "@/assets/eiyarkai-logo.png.asset.json";
import { BUSINESS, GREETING, waLink } from "@/lib/whatsapp";
import { NAV_LINKS } from "./Navbar";
import { Reveal, SectionHeading } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.mapsQuery)}&output=embed`;
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BUSINESS.mapsQuery)}`;

export function Contact() {
  return (
    <section id="contact" className="bg-muted/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Visit Us" title="Find us in Komarapalayam" text="On Bypass Road, just behind Gowri Theater." />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-border bg-card p-6 sm:p-9">
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-clay-soft text-primary">
                    <MapPin className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-secondary">Address</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{BUSINESS.address}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-clay-soft text-primary">
                    <Clock className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-secondary">Opening Hours</h3>
                    <p className="mt-1 text-sm text-muted-foreground">Mon–Sun: 11:00 AM – 10:00 PM</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-clay-soft text-primary">
                    <Phone className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-secondary">Phone</h3>
                    <a href={`tel:${BUSINESS.phoneTel}`} className="mt-1 block text-sm font-medium text-primary underline-offset-4 hover:underline">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-whatsapp text-whatsapp-foreground">
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-secondary">WhatsApp</h3>
                    <a href={waLink(GREETING)} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm font-medium text-primary underline-offset-4 hover:underline">
                      Chat with us on WhatsApp
                    </a>
                  </div>
                </li>
              </ul>
              <a
                href={DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-warm transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                <Navigation className="size-4" /> Get Directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-80 overflow-hidden rounded-3xl border border-border bg-card sm:h-full sm:min-h-[26rem]">
              <iframe
                title="Map showing Eiyarkai Manpanai Unavagam"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="size-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo.url} alt="" width={56} height={56} loading="lazy" className="size-14" />
            <p className="font-serif text-lg font-semibold leading-tight">{BUSINESS.name}</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-background/70">{BUSINESS.tagline}</p>
        </div>
        <div>
          <h3 className="text-base font-semibold text-gold">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm text-background/75">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-background">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-base font-semibold text-gold">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-background/75">
            <li>
              <a href={`tel:${BUSINESS.phoneTel}`} className="hover:text-background">
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={waLink(GREETING)} target="_blank" rel="noopener noreferrer" className="hover:text-background">
                WhatsApp us
              </a>
            </li>
            <li className="leading-relaxed">{BUSINESS.address}</li>
          </ul>
        </div>
        <div>
          <h3 className="text-base font-semibold text-gold">Opening Hours</h3>
          <p className="mt-4 text-sm text-background/75">Monday – Sunday</p>
          <p className="text-sm text-background/75">11:00 AM – 10:00 PM</p>
        </div>
      </div>
      <div className="border-t border-background/15 px-4 py-6 pb-24 text-center text-xs text-background/60 sm:pb-6">
        © 2026 Eiyarkai Manpanai Unavagam. All rights reserved.
      </div>
    </footer>
  );
}
