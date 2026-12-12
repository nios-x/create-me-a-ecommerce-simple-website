import { Link } from "react-router-dom"
import { X, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react"
import { buttonClasses } from "../ui/Button"
import type { CartItem } from "../../hooks/useCart"

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQuantity: (id: string, variant: string, delta: number) => void
  onRemoveItem: (id: string, variant: string) => void
  subtotal: number
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  subtotal,
}: CartDrawerProps) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-foreground/30 backdrop-blur-xs transition-opacity duration-300"
      aria-labelledby="cart-heading"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop tap dismiss */}
      <button
        type="button"
        className="fixed inset-0 cursor-default"
        aria-label="Close cart drawer backdrop"
        onClick={onClose}
      />

      <aside className="relative flex flex-col w-full max-w-md h-full bg-background border-l border-border p-6 shadow-2xl z-10 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-primary" aria-hidden="true" />
            <h2 id="cart-heading" className="font-heading text-2xl tracking-tight text-foreground">
              Your Atelier Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 -mr-2 text-muted-foreground hover:text-foreground rounded-ui focus-visible:ring-2 focus-visible:ring-ring transition-colors"
            aria-label="Close cart drawer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto py-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <p className="text-muted-foreground font-body text-sm">
                Your bag holds no objects yet.
              </p>
              <Link
                to="/catalog"
                onClick={onClose}
                className={buttonClasses("outline", "sm")}
              >
                Explore Catalog
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-border/60">
              {items.map((item) => (
                <li key={`${item.id}-${item.variant}`} className="py-4 flex gap-4 first:pt-0 last:pb-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={96}
                    className="w-20 h-24 object-cover rounded-ui border border-border/50 shrink-0 bg-muted/20"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="flex flex-col justify-between flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h3 className="font-heading text-lg leading-tight text-foreground truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs text-muted-foreground font-body mt-0.5">
                          {item.variant}
                        </p>
                      </div>
                      <span className="font-body text-sm font-medium tabular-nums text-foreground shrink-0">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-border rounded-ui">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.variant, -1)}
                          className="h-7 w-7 inline-flex items-center justify-center text-muted-foreground hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="px-2 text-xs font-medium tabular-nums text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.variant, 1)}
                          className="h-7 w-7 inline-flex items-center justify-center text-muted-foreground hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id, item.variant)}
                        className="text-xs text-muted-foreground underline hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring"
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

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border pt-4 pb-2 space-y-4">
            <div className="space-y-1.5 text-xs text-muted-foreground">
              <div className="flex justify-between text-sm font-medium text-foreground">
                <span>Estimated Subtotal</span>
                <span className="tabular-nums">${subtotal.toLocaleString()}</span>
              </div>
              <p>Taxes and climate-neutral shipping calculated at checkout.</p>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <Link
                to="/checkout"
                onClick={onClose}
                className={buttonClasses("primary", "lg", "w-full justify-between")}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className={buttonClasses("ghost", "sm", "w-full text-muted-foreground")}
              >
                Continue Browsing
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
