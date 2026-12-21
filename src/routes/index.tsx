import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { Booking } from "@/components/site/Booking";
import { CartDrawer } from "@/components/site/CartDrawer";
import { Contact, Footer } from "@/components/site/Contact";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { MenuSection } from "@/components/site/MenuSection";
import { Navbar } from "@/components/site/Navbar";
import { Splash } from "@/components/site/Splash";

const TITLE = "Eiyarkai Manpanai Unavagam | Authentic Mud-Pot Dining in Komarapalayam";
const DESCRIPTION =
  "Traditional South Indian recipes slow-cooked in natural clay pots. See the full menu with prices and book a table on WhatsApp. Open daily 11 AM – 10 PM.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  const change = (id: number, delta: number) =>
    setCart((c) => {
      const qty = Math.max(0, Math.min(50, (c[id] ?? 0) + delta));
      const { [id]: _old, ...rest } = c;
      return qty === 0 ? rest : { ...rest, [id]: qty };
    });

  return (
    <div className="min-h-screen bg-background">
      <Splash />
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuSection cart={cart} onChange={change} onOpenCart={() => setCartOpen(true)} />
        <Booking />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} cart={cart} onChange={change} onClear={() => setCart({})} />
    </div>
  );
}
