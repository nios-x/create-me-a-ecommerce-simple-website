import { X, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react"
import { Link } from "react-router-dom"
import { buttonClasses } from "../ui/Button"
import type { CartItem } from "../../hooks/useCart"

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  subtotal: number
  onUpdateQuantity: (id: string, variant: string, delta: number) => void
  onRemoveItem: (id: string, variant: string) => void
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  subtotal,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-foreground/20 backdrop-blur-[2px] transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-heading"
    >
      <button
        type="button"
        className="fixed inset-0 cursor-default bg-transparent"
        onClick={onClose}
        aria-label="Close cart drawer overlay"
      />
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-background text-foreground shadow-2xl border-l border-border">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-primary" aria-hidden="true" />
            <h2
              id="cart-drawer-heading"
              className="font-heading text-xl tracking-tight text-foreground"
            >
              Your Selection ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none transition-colors"
            aria-label="Close cart drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="font-heading text-lg text-foreground">The basket is empty</p>
              <p className="mt-1 text-sm text-muted-foreground max-w-xs">
                Explore our hand-turned ceramics, lighting, and textiles to begin your collection.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-ui border border-border px-5 py-2.5 text-xs uppercase tracking-widest font-medium hover:bg-muted transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-border" role="list">
              {items.map((item) => (
                <li key={`${item.id}-${item.variant}`} className="py-5 flex gap-4">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    width={72}
                    height={88}
                    className="h-22 w-18 shrink-0 rounded-ui bg-muted object-cover" loading="lazy" decoding="async" />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-heading text-base leading-snug text-foreground">
                          {item.title}
                        </h3>
                        <p className="font-heading text-sm text-foreground tabular-nums">
                          ${(item.price * item.quantity).toFixed(0)}
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Finish: {item.variant}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-ui border border-border">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.variant, -1)}
                          className="p-1.5 text-muted-foreground hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                          aria-label={`Decrease quantity of ${item.title}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs tabular-nums font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.variant, 1)}
                          className="p-1.5 text-muted-foreground hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                          aria-label={`Increase quantity of ${item.title}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id, item.variant)}
                        className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-4"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-border bg-card/60 p-6 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping calculation</span>
                <span className="text-foreground">Calculated at checkout</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-border/60">
                <span className="font-heading text-base text-foreground">Subtotal</span>
                <span className="font-heading text-lg text-foreground tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Link
                to="/checkout"
                onClick={onClose}
                className={buttonClasses("primary", "lg", "w-full justify-between")}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/catalog"
                onClick={onClose}
                className={buttonClasses("outline", "md", "w-full")}
              >
                View Full Catalog
              </Link>
            </div>

            <p className="text-center text-[11px] text-muted-foreground">
              Handcrafted in limited editions · Insured express carbon-neutral delivery
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
