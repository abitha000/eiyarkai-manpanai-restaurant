import { Flame, Leaf, Users } from "lucide-react";
import about from "@/assets/claypot-fire.jpg.asset.json";
import { Reveal } from "./Reveal";

const FEATURES = [
  { icon: Flame, title: "100% Clay Pot Cooking", text: "Our signature dishes simmer slowly in natural mud pots for a deep, earthy taste." },
  { icon: Leaf, title: "Fresh Local Ingredients", text: "Country chicken, fresh vegetables and hand-ground spices, cooked to order." },
  { icon: Users, title: "Family-Friendly Ambiance", text: "Family seating, an AC hall and relaxed dining for every occasion." },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative">
          <img
            src={about.url}
            alt="Clay pots simmering over a wood fire"
            width={1152}
            height={1440}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-warm"
          />
          <div className="absolute -bottom-6 right-4 rounded-2xl bg-secondary px-6 py-4 text-secondary-foreground shadow-xl sm:right-8">
            <p className="font-serif text-3xl font-semibold text-gold">4.1 ★</p>
            <p className="text-xs uppercase tracking-widest">2,300+ reviews</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Our Story</p>
          <h2 className="mt-3 text-3xl font-semibold text-secondary sm:text-4xl md:text-5xl">
            The taste of tradition, <span className="italic text-primary">straight from the manpanai</span>
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            At Eiyarkai Manpanai Unavagam we cook the way our grandmothers did — in natural clay pots, over a steady
            flame, with traditional spices. Clay heats gently and evenly, so meat stays tender, gravies turn thick and
            every dish carries the warm, earthy aroma that only a mud pot can give.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Slow cooking in clay holds in moisture and flavour, which means food needs less oil and keeps more of its
            natural goodness. From Nattu Kozhi and Pallipalayam specials to biriyani and tandoori, every plate is made
            fresh for you and your family.
          </p>
          <p className="mt-6 border-l-4 border-primary pl-4 font-serif text-lg italic text-secondary">
            பாரம்பரியத்தின் மீட்டெடுப்பு — reviving tradition, one pot at a time.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-20 grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 100}>
            <div className="h-full rounded-3xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-warm">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-clay-soft text-primary">
                <f.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-secondary">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
