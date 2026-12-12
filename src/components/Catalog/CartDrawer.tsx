import { Link } from "react-router-dom"
import { X, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react"
import { Button, buttonClasses } from "../ui/Button"
import { CartItem } from "../../hooks/useCart"

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQty: (id: string, variant: string, delta: number) => void
  onRemove: (id: string, variant: string) => void
  subtotal: number
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  subtotal,
}: CartDrawerProps) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-foreground/20 backdrop-blur-xs transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-heading"
    >
      <button
        type="button"
        className="fixed inset-0 cursor-default border-0 bg-transparent p-0"
        onClick={onClose}
        aria-label="Close cart backdrop"
      />
      <div className="relative flex w-full max-w-md flex-col justify-between border-l border-border bg-background p-6 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-accent" />
            <h2 id="cart-drawer-heading" className="font-heading text-2xl tracking-tight text-foreground">
              Your Selection
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="flex h-11 w-11 items-center justify-center rounded-ui text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6" tabIndex={0} aria-label="Cart items scroll area">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="font-heading text-xl text-foreground">The tray is currently empty.</p>
              <p className="mt-2 text-sm text-muted-foreground max-w-xs">
                Explore our collected objects for intentional living spaces.
              </p>
              <Button variant="outline" className="mt-6" onClick={onClose}>
                Continue Browsing
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-border" role="list">
              {items.map((item) => (
                <li key={`${item.id}-${item.variantName}`} className="flex gap-4 py-4">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="h-20 w-20 rounded-ui object-cover border border-border" loading="lazy" decoding="async" />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-heading text-base font-normal text-foreground">
                          {item.name}
                        </h3>
                        <p className="font-medium text-sm tabular-nums text-foreground">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Finish: {item.variantName}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-border rounded-ui">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.variantName, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.variantName, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(item.id, item.variantName)}
                        className="text-xs text-muted-foreground underline-offset-4 hover:underline hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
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

        {items.length > 0 && (
          <div className="border-t border-border pt-5">
            <div className="flex justify-between items-baseline mb-4">
              <span className="text-sm text-muted-foreground">Subtotal</span>
              <span className="font-heading text-xl tabular-nums text-foreground">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              Taxes calculated at checkout. Free shipping on continental orders over $150.
            </p>
            <div className="flex flex-col gap-2">
              <Link
                to="/checkout"
                onClick={onClose}
                className={buttonClasses("primary", "lg", "w-full justify-center gap-2")}
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Button variant="ghost" size="sm" onClick={onClose} className="w-full">
                Keep shopping
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
