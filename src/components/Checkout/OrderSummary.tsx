import { useState } from "react"
import { Link } from "react-router-dom"
import { Tag, Check, ArrowRight, ShieldCheck, Truck } from "lucide-react"
import { CartItem } from "./types"

interface OrderSummaryProps {
  items: CartItem[]
  subtotal: number
  discount: number
  shippingCost: number
  tax: number
  total: number
  freeShippingThreshold: number
  promoCode: string
  setPromoCode: (code: string) => void
  applyPromo: (code: string) => { success: boolean; message: string }
  onRemoveItem: (id: string, variant: string) => void
}

export function OrderSummary({
  items,
  subtotal,
  discount,
  shippingCost,
  tax,
  total,
  freeShippingThreshold,
  promoCode,
  setPromoCode,
  applyPromo,
  onRemoveItem,
}: OrderSummaryProps) {
  const [inputCode, setInputCode] = useState("")
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null)

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal)
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100)

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputCode.trim()) return
    const result = applyPromo(inputCode.trim())
    setPromoMessage({ text: result.message, isError: !result.success })
    if (result.success) {
      setInputCode("")
    }
  }

  return (
    <aside
      aria-label="Order summary and items"
      className="bg-card border border-border p-6 sm:p-8 rounded-ui flex flex-col gap-6"
    >
      <div>
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="font-heading text-2xl tracking-tight text-card-foreground">
            Order Review
          </h2>
          <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
            {items.reduce((acc, it) => acc + it.quantity, 0)} Items
          </span>
        </div>

        {/* Free shipping progress bar */}
        <div className="mt-4 p-3.5 bg-muted/40 rounded-ui border border-border/60">
          <div className="flex items-center gap-2 text-xs text-foreground mb-2">
            <Truck className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
            <span>
              {remainingForFreeShipping === 0 ? (
                <span className="font-medium text-foreground">
                  Complimentary white-glove packaging unlocked
                </span>
              ) : (
                <span>
                  Add{" "}
                  <strong className="font-medium tabular-nums">
                    ${remainingForFreeShipping.toFixed(2)}
                  </strong>{" "}
                  for complimentary courier dispatch
                </span>
              )}
            </span>
          </div>
          <div
            className="w-full bg-border h-1.5 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={Math.round(freeShippingProgress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Free shipping qualification progress"
          >
            <div
              className="bg-primary h-full transition-transform duration-300 origin-left"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Item list */}
      <ul className="divide-y divide-border -my-2" aria-label="Review basket contents">
        {items.map((item) => (
          <li
            key={`${item.id}-${item.variant}`}
            className="py-4 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={item.image}
                alt={item.name}
                width={64}
                height={64}
                className="w-16 h-16 rounded-ui object-cover border border-border/80 shrink-0" loading="lazy" decoding="async" />
              <div className="min-w-0">
                <p className="font-medium text-foreground text-sm truncate">{item.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Finish: {item.variant} · Qty {item.quantity}
                </p>
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id, item.variant)}
                  className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 mt-1 transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="text-sm font-medium tabular-nums text-foreground">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          </li>
        ))}
      </ul>

      {/* Promo Code Form */}
      <form onSubmit={handleApplyPromo} className="pt-2 border-t border-border">
        <label
          htmlFor="promo-code"
          className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5 font-medium"
        >
          Architectural Archival / Studio Code
        </label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Tag
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground"
            />
            <input
              id="promo-code"
              type="text"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              placeholder="e.g. ATELIER10"
              className="w-full pl-9 pr-3 py-2 text-sm bg-background border border-border rounded-ui text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 text-xs font-medium uppercase tracking-wider bg-secondary text-secondary-foreground rounded-ui hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors shrink-0"
          >
            Apply
          </button>
        </div>
        {promoMessage && (
          <p
            aria-live="polite"
            className={`text-xs mt-2 ${
              promoMessage.isError ? "text-red-700" : "text-emerald-700"
            }`}
          >
            {promoMessage.text}
          </p>
        )}
        {promoCode && (
          <div className="flex items-center justify-between text-xs text-emerald-800 bg-emerald-50/50 p-2 rounded-ui mt-2 border border-emerald-200">
            <span className="flex items-center gap-1.5 font-medium">
              <Check className="h-3 w-3" aria-hidden="true" /> Code &ldquo;{promoCode}&rdquo; active
            </span>
            <button
              type="button"
              onClick={() => {
                setPromoCode("")
                setPromoMessage(null)
              }}
              className="text-xs underline hover:no-underline text-emerald-900"
            >
              Remove
            </button>
          </div>
        )}
      </form>

      {/* Numerical breakdown */}
      <div className="space-y-2.5 pt-2 border-t border-border text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span className="tabular-nums font-medium text-foreground">
            ${subtotal.toFixed(2)}
          </span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-emerald-800">
            <span>Studio Privilege Discount</span>
            <span className="tabular-nums font-medium">-${discount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between text-muted-foreground">
          <span>Courier Shipping</span>
          <span className="tabular-nums font-medium text-foreground">
            {shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Calculated Tax (State &amp; Local)</span>
          <span className="tabular-nums font-medium text-foreground">${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-baseline pt-3 border-t border-border text-base font-medium text-foreground">
          <span>Estimated Total</span>
          <span className="font-heading text-2xl tabular-nums tracking-tight">
            ${total.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="pt-2 flex items-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
        <span>30-day architectural provenance guarantee &amp; insured freight.</span>
      </div>

      <div className="text-center pt-1">
        <Link
          to="/catalog"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group"
        >
          <span>Continue browsing catalog</span>
          <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </aside>
  )
}
