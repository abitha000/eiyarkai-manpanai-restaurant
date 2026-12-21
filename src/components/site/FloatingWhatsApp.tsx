import { GREETING, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink(GREETING)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat / Book Table on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center"
    >
      <span className="pointer-events-none mr-3 hidden rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
        Chat / Book Table
      </span>
      <span className="wa-pulse flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-xl transition-transform group-hover:scale-110">
        <WhatsAppIcon className="size-7" />
      </span>
    </a>
  );
}
