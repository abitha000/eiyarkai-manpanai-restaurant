import { useEffect, useState } from "react";
import logo from "@/assets/eiyarkai-logo.png.asset.json";
import { BUSINESS } from "@/lib/whatsapp";

/** Welcome animation shown once each time the site loads. */
export function Splash() {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fade = window.setTimeout(() => setPhase("fade"), reduce ? 600 : 2400);
    const gone = window.setTimeout(() => setPhase("gone"), reduce ? 900 : 3100);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(gone);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = phase === "gone" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div
      data-testid="splash"
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-secondary px-6 transition-opacity duration-700 ${
        phase === "fade" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative flex items-center justify-center">
        <span className="splash-ring absolute size-56 rounded-full border-2 border-gold sm:size-72" />
        <span
          className="splash-ring absolute size-56 rounded-full border-2 border-primary sm:size-72"
          style={{ animationDelay: "0.7s" }}
        />
        <img
          src={logo.url}
          alt=""
          width={800}
          height={800}
          fetchPriority="high"
          className="splash-logo relative size-56 drop-shadow-2xl sm:size-72"
        />
      </div>
      <p className="splash-text mt-8 text-center font-serif text-2xl font-semibold text-secondary-foreground sm:text-3xl">
        {BUSINESS.name}
      </p>
      <p className="splash-text mt-2 text-center text-sm tracking-wide text-gold" style={{ animationDelay: "1s" }}>
        Welcome · வணக்கம்
      </p>
    </div>
  );
}
