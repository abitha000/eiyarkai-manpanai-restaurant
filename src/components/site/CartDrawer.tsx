import { Minus, Plus, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { MENU } from "@/lib/menu-data";
import { buildOrderMessage, orderTotal, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cart: Record<number, number>;
  onChange: (id: number, delta: number) => void;
  onClear: () => void;
};

export function CartDrawer({ open, onOpenChange, cart, onChange, onClear }: Props) {
  const lines = MENU.filter((m) => (cart[m.id] ?? 0) > 0).map((m) => ({ ...m, qty: cart[m.id] ?? 0 }));
  const total = orderTotal(lines);
  const hasUnpriced = lines.some((l) => l.price === null);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-5 py-5 text-left">
          <SheetTitle className="font-serif text-2xl text-secondary">Your order</SheetTitle>
          <SheetDescription>Send this list to us on WhatsApp to order or ask a question.</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5">
          {lines.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">No dishes yet. Add some from the menu.</p>
          ) : (
            <ul>
              {lines.map((l) => (
                <li key={l.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border/70 py-4">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">{l.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {l.price === null ? "Price on request" : `₹${l.price} × ${l.qty} = ₹${l.price * l.qty}`}
                    </p>
                  </div>
                  <div className="inline-flex shrink-0 items-center rounded-full border border-border">
                    <button type="button" aria-label={`Remove one ${l.name}`} onClick={() => onChange(l.id, -1)} className="flex size-9 items-center justify-center">
                      <Minus className="size-4" />
                    </button>
                    <span className="min-w-5 text-center text-sm font-semibold">{l.qty}</span>
                    <button type="button" aria-label={`Add one more ${l.name}`} onClick={() => onChange(l.id, 1)} className="flex size-9 items-center justify-center">
                      <Plus className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 ? (
          <div className="border-t border-border bg-muted/60 px-5 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted-foreground">Total</span>
              <span className="font-serif text-2xl font-semibold text-primary">₹{total}</span>
            </div>
            {hasUnpriced ? (
              <p className="mt-1 text-xs text-muted-foreground">Pre-order clay pot specials are not included in the total.</p>
            ) : null}
            <a
              href={waLink(buildOrderMessage(lines))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3.5 text-sm font-semibold text-whatsapp-foreground transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="size-5" />
              Send order on WhatsApp
            </a>
            <button
              type="button"
              onClick={onClear}
              className="mt-3 flex w-full items-center justify-center gap-2 text-sm text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="size-4" /> Clear order
            </button>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
