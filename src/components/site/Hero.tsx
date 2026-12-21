import { ChevronDown, Star } from "lucide-react";
import hero from "@/assets/claypot-feast.jpg.asset.json";
import { GREETING, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden sm:min-h-[calc(100svh-5rem)]">
      <img
        src={hero.url}
        alt="Clay pot biryani and curries served on a banana leaf"
        width={1792}
        height={1008}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-foreground via-foreground/70 to-foreground/40 md:bg-linear-to-r md:from-foreground/90 md:via-foreground/65 md:to-foreground/10" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl text-background">
          <p className="inline-flex items-center gap-2 rounded-full border border-background/30 bg-background/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] backdrop-blur-sm">
            Komarapalayam · Tamil Nadu
          </p>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] sm:text-6xl lg:text-7xl">
            Experience Authentic <span className="italic text-gold">Mud-Pot</span> Dining
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-background/85 sm:text-lg">
            Traditional recipes slow-cooked in natural clay pots for rich, earthy flavors in the heart of Komarapalayam.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink(GREETING)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-warm transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="size-5" />
              Book a Table on WhatsApp
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full border border-background/60 px-7 py-4 text-base font-semibold text-background transition-colors hover:bg-background hover:text-foreground"
            >
              Explore Menu
            </a>
          </div>

          <p className="mt-8 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl bg-foreground/50 px-4 py-3 text-sm font-medium backdrop-blur-sm">
            <span className="inline-flex items-center gap-1">
              4.1 <Star className="size-4 fill-gold text-gold" aria-hidden="true" /> Rating
            </span>
            <span aria-hidden="true">·</span>
            <span>2,300+ Happy Diners</span>
            <span aria-hidden="true">·</span>
            <span>Open Daily 11 AM – 10 PM</span>
          </p>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to our story"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 animate-bounce text-background/80 md:block"
      >
        <ChevronDown className="size-7" />
      </a>
    </section>
  );
}
