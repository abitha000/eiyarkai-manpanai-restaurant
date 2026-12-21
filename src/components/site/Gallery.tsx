import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import pot from "@/assets/nattu-kozhi-pot.jpg.asset.json";
import leaf from "@/assets/banana-leaf-spread.jpg.asset.json";
import hall from "@/assets/dining-hall.jpg.asset.json";
import family from "@/assets/family-dining.jpg.asset.json";
import tandoori from "@/assets/tandoori-plate.jpg.asset.json";
import exterior from "@/assets/restaurant-exterior.jpg.asset.json";
import feast from "@/assets/claypot-feast.jpg.asset.json";
import fire from "@/assets/claypot-fire.jpg.asset.json";
import { Reveal, SectionHeading } from "./Reveal";

const PHOTOS = [
  { src: pot.url, alt: "Signature country chicken roast in a clay pot", tall: true },
  { src: leaf.url, alt: "Banana leaf meal spread", tall: false },
  { src: hall.url, alt: "Rustic dining hall", tall: false },
  { src: family.url, alt: "A family enjoying a meal together", tall: true },
  { src: tandoori.url, alt: "Tandoori chicken leg pieces", tall: false },
  { src: fire.url, alt: "Clay pots cooking over a wood fire", tall: true },
  { src: feast.url, alt: "Clay pot biriyani and curries", tall: false },
  { src: exterior.url, alt: "Restaurant entrance at dusk", tall: true },
];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? undefined : PHOTOS[index];
  const step = (d: number) => setIndex((i) => (i === null ? i : (i + d + PHOTOS.length) % PHOTOS.length));

  return (
    <section id="gallery" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Gallery" title="A feast for the eyes" text="Clay pots, banana leaves and happy tables. Tap a photo to view it larger." />

        <div className="mt-12 columns-2 gap-3 sm:gap-4 lg:columns-3">
          {PHOTOS.map((p, i) => (
            <Reveal key={p.src} className="mb-3 break-inside-avoid sm:mb-4">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View photo: ${p.alt}`}
                className="group block w-full overflow-hidden rounded-2xl"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${p.tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}
                />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog open={index !== null} onOpenChange={(o) => (o ? null : setIndex(null))}>
        <DialogContent
          className="max-w-4xl gap-3 border-0 bg-foreground p-3 text-background sm:rounded-2xl"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <DialogTitle className="sr-only">Photo preview</DialogTitle>
          {current ? (
            <>
              <img src={current.src} alt={current.alt} className="max-h-[75vh] w-full rounded-xl object-contain" />
              <div className="flex items-center justify-between gap-3 px-1 pb-1">
                <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background/15 hover:bg-background/30">
                  <ChevronLeft className="size-5" />
                </button>
                <DialogDescription className="text-center text-sm text-background/80">{current.alt}</DialogDescription>
                <button type="button" aria-label="Next photo" onClick={() => step(1)} className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background/15 hover:bg-background/30">
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
