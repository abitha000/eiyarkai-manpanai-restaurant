import { useMemo, useState } from "react";
import { Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { CATEGORIES, MENU, type CategoryId, type MenuItem } from "@/lib/menu-data";
import { buildDishInquiry, waLink } from "@/lib/whatsapp";
import { Reveal, SectionHeading } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

const PAGE = 12;

export function DietBadge({ veg }: { veg: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md bg-card px-1.5 py-1 text-[10px] font-semibold uppercase tracking-wide shadow-sm ${
        veg ? "text-veg" : "text-nonveg"
      }`}
    >
      <span className={`flex size-3.5 items-center justify-center rounded-[3px] border-2 ${veg ? "border-veg" : "border-nonveg"}`}>
        <span className={`size-1.5 rounded-full ${veg ? "bg-veg" : "bg-nonveg"}`} />
      </span>
      {veg ? "Veg" : "Non-Veg"}
    </span>
  );
}

type Props = {
  cart: Record<number, number>;
  onChange: (id: number, delta: number) => void;
  onOpenCart: () => void;
};

export function MenuSection({ cart, onChange, onOpenCart }: Props) {
  const [tab, setTab] = useState<CategoryId | "all">("all");
  const [limit, setLimit] = useState(PAGE);

  const items = useMemo(() => (tab === "all" ? MENU : MENU.filter((m) => m.category === tab)), [tab]);
  const visible = items.slice(0, limit);
  const blurb = tab === "all" ? "Everything on our menu card, with prices." : CATEGORIES.find((c) => c.id === tab)?.blurb;
  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  const tabs: { id: CategoryId | "all"; label: string }[] = [{ id: "all", label: "All" }, ...CATEGORIES];

  return (
    <section id="menu" className="bg-muted/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Menu"
          title="Cooked fresh, served hot"
          text="Pick your favourites and send your order or enquiry to us on WhatsApp. Kindly allow a minimum of 20 minutes to prepare your food."
        />

        <div className="-mx-4 mt-10 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap sm:justify-center">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tab === t.id}
                onClick={() => {
                  setTab(t.id);
                  setLimit(PAGE);
                }}
                className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-medium transition-colors ${
                  tab === t.id
                    ? "border-secondary bg-secondary text-secondary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          {blurb} <span className="font-medium text-foreground">{items.length} dishes</span>
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((item) => (
            <DishCard key={item.id} item={item} qty={cart[item.id] ?? 0} onChange={onChange} />
          ))}
        </div>

        {items.length > limit ? (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setLimit(items.length)}
              className="rounded-full border border-secondary px-7 py-3 text-sm font-semibold text-secondary transition-colors hover:bg-secondary hover:text-secondary-foreground"
            >
              Show all {items.length} dishes
            </button>
          </div>
        ) : null}
      </div>

      {count > 0 ? (
        <button
          type="button"
          onClick={onOpenCart}
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-3.5 text-sm font-semibold text-secondary-foreground shadow-xl transition-transform hover:-translate-y-0.5"
        >
          <ShoppingBag className="size-5" />
          View order ({count})
        </button>
      ) : null}
    </section>
  );
}

function DishCard({ item, qty, onChange }: { item: MenuItem; qty: number; onChange: (id: number, delta: number) => void }) {
  return (
    <Reveal className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-warm">
        <div className="relative aspect-[4/3] overflow-hidden bg-clay-soft">
          <img
            src={item.image}
            alt={item.name}
            width={600}
            height={450}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-2 top-2">
            <DietBadge veg={item.veg} />
          </div>
          {item.mustTry ? (
            <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-gold px-1.5 py-1 text-[10px] font-bold uppercase tracking-wide text-foreground">
              <Sparkles className="size-3" /> Must try
            </span>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col p-3 sm:p-4">
          <h3 className="text-[15px] font-semibold leading-snug text-secondary sm:text-lg">{item.name}</h3>
          {item.note ? <p className="mt-1 text-xs leading-snug text-muted-foreground">{item.note}</p> : null}
          <div className="mt-auto flex items-center justify-between gap-2 pt-3">
            <p className="font-serif text-lg font-semibold text-primary">
              {item.price === null ? <span className="text-sm">Ask price</span> : `₹${item.price}`}
            </p>
            <div className="flex items-center gap-1.5">
              <a
                href={waLink(buildDishInquiry(item.name))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Inquire about ${item.name} on WhatsApp`}
                className="inline-flex size-9 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground transition-transform hover:scale-110"
              >
                <WhatsAppIcon className="size-4" />
              </a>
              {qty === 0 ? (
                <button
                  type="button"
                  onClick={() => onChange(item.id, 1)}
                  aria-label={`Add ${item.name} to order`}
                  className="inline-flex h-9 items-center gap-1 rounded-full bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform hover:scale-105"
                >
                  <Plus className="size-4" /> Add
                </button>
              ) : (
                <div className="inline-flex h-9 items-center rounded-full bg-primary text-primary-foreground">
                  <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => onChange(item.id, -1)} className="flex size-9 items-center justify-center">
                    <Minus className="size-4" />
                  </button>
                  <span className="min-w-4 text-center text-sm font-semibold">{qty}</span>
                  <button type="button" aria-label={`Add one more ${item.name}`} onClick={() => onChange(item.id, 1)} className="flex size-9 items-center justify-center">
                    <Plus className="size-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
