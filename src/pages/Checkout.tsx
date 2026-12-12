import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { ChevronRight, ArrowLeft, RefreshCw, ShoppingBag } from "lucide-react"
import { OrderSummary } from "../components/Checkout/OrderSummary"
import { ShippingPaymentForm } from "../components/Checkout/ShippingPaymentForm"
import { OrderConfirmation } from "../components/Checkout/OrderConfirmation"
import { CartItem, PlacedOrder, ShippingDetails } from "../components/Checkout/types"

const DEFAULT_INITIAL_CART: CartItem[] = [
  {
    id: "obj-01",
    name: "Brutalist Cast Bronze Candlestick",
    variant: "Smoked Bronze",
    price: 140,
    quantity: 1,
    image: "https://picsum.photos/seed/bronze-candlestick-stone/600/600",
  },
  {
    id: "obj-02",
    name: "Hand-Thrown Stoneware Pitcher",
    variant: "Unglazed Sand",
    price: 85,
    quantity: 1,
    image: "https://picsum.photos/seed/stoneware-pitcher-pottery/600/600",
  },
  {
    id: "obj-03",
    name: "Raw Woven Belgian Linen Throw",
    variant: "Oatmeal",
    price: 195,
    quantity: 1,
    image: "https://picsum.photos/seed/linen-throw-blanket/600/600",
  },
]

const FREE_SHIPPING_THRESHOLD = 300
const STANDARD_SHIPPING_FEE = 18
const EXPRESS_SURCHARGE = 25
const TAX_RATE = 0.0825 // 8.25%

export default function Checkout() {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem("atelier_cart_items")
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed
        }
      }
    } catch {
      // Fallback
    }
    return DEFAULT_INITIAL_CART
  })

  const [promoCode, setPromoCode] = useState<string>("")
  const [discountPercent, setDiscountPercent] = useState<number>(0)
  const [shippingSpeed, setShippingSpeed] = useState<"standard" | "express">("standard")
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null)

  // Persist cart changes
  useEffect(() => {
    try {
      localStorage.setItem("atelier_cart_items", JSON.stringify(items))
    } catch {
      // ignore
    }
  }, [items])

  // Calculation helpers
  const subtotal = items.reduce((acc, it) => acc + it.price * it.quantity, 0)
  const discountAmount = (subtotal * discountPercent) / 100

  const baseShippingCost =
    subtotal === 0
      ? 0
      : subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE

  const finalShippingCost =
    subtotal === 0
      ? 0
      : shippingSpeed === "express"
      ? baseShippingCost + EXPRESS_SURCHARGE
      : baseShippingCost

  const taxableAmount = Math.max(0, subtotal - discountAmount)
  const calculatedTax = taxableAmount > 0 ? taxableAmount * TAX_RATE : 0
  const totalAmount = taxableAmount + finalShippingCost + calculatedTax

  const handleApplyPromo = (code: string) => {
    const formatted = code.toUpperCase().trim()
    if (formatted === "ATELIER10") {
      setPromoCode("ATELIER10")
      setDiscountPercent(10)
      return { success: true, message: "10% Archival Privilege applied." }
    }
    if (formatted === "ARCHITECT15") {
      setPromoCode("ARCHITECT15")
      setDiscountPercent(15)
      return { success: true, message: "15% Studio Partner privilege applied." }
    }
    return {
      success: false,
      message: "Unrecognized privilege code. Try ATELIER10 or ARCHITECT15.",
    }
  }

  const handleRemoveItem = (id: string, variant: string) => {
    setItems((prev) => prev.filter((it) => !(it.id === id && it.variant === variant)))
  }

  const handleRestoreDefaultCart = () => {
    setItems(DEFAULT_INITIAL_CART)
    setPromoCode("")
    setDiscountPercent(0)
  }

  const handleSubmitOrder = (shippingDetails: ShippingDetails) => {
    setIsSubmitting(true)
    setTimeout(() => {
      const uniqueId = `ATL-${Math.floor(100000 + Math.random() * 900000)}`
      const now = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })

      const newOrder: PlacedOrder = {
        orderId: uniqueId,
        date: now,
        items,
        subtotal,
        discount: discountAmount,
        shippingCost: finalShippingCost,
        tax: calculatedTax,
        total: totalAmount,
        shipping: shippingDetails,
        promoCodeApplied: promoCode || undefined,
      }

      setPlacedOrder(newOrder)
      setIsSubmitting(false)
      // Empty the cart
      setItems([])
      try {
        localStorage.removeItem("atelier_cart_items")
      } catch {
        // ignore
      }
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 900)
  }

  const handleResetSimulation = () => {
    setPlacedOrder(null)
    setItems(DEFAULT_INITIAL_CART)
    setPromoCode("")
    setDiscountPercent(0)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <main className="min-h-dvh bg-background text-foreground py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <nav aria-label="Checkout Breadcrumbs" className="mb-8">
          <ol className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
            </li>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <li>
              <Link to="/catalog" className="hover:text-foreground transition-colors">
                Catalog
              </Link>
            </li>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <li className="text-foreground font-medium" aria-current="page">
              Checkout
            </li>
          </ol>
        </nav>

        {/* View Mode: Order Confirmation */}
        {placedOrder ? (
          <OrderConfirmation order={placedOrder} onReset={handleResetSimulation} />
        ) : items.length === 0 ? (
          /* Empty Basket State */
          <div className="max-w-xl mx-auto text-center py-16 px-4 bg-card border border-border rounded-ui">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4 text-muted-foreground">
              <ShoppingBag className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="font-heading text-3xl text-foreground mb-2">
              Your acquisition bag is empty
            </h1>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto mb-6">
              Select handcrafted objects from our curated lighting, ceramics, and textiles catalog.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/catalog"
                className="w-full sm:w-auto px-5 py-2.5 bg-primary text-primary-foreground text-xs uppercase tracking-wider font-medium rounded-ui hover:bg-primary/90 transition-colors"
              >
                Explore Catalog
              </Link>
              <button
                type="button"
                onClick={handleRestoreDefaultCart}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs uppercase tracking-wider border border-border rounded-ui hover:bg-muted text-foreground transition-colors"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Reload Sample Bag
              </button>
            </div>
          </div>
        ) : (
          /* Two-step Checkout View */
          <div>
            <div className="mb-8">
              <h1 className="font-heading text-3xl sm:text-5xl text-foreground">
                Acquisition &amp; Dispatch
              </h1>
              <p className="text-sm text-muted-foreground mt-2 max-w-prose">
                Review your reserved artifacts, configure insured freight, and simulate your secure
                acquisition order.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Shipping and Payment Form: 7 columns */}
              <div className="lg:col-span-7">
                <ShippingPaymentForm
                  onSubmitOrder={handleSubmitOrder}
                  isSubmitting={isSubmitting}
                  totalAmount={totalAmount}
                  shippingCost={finalShippingCost}
                  onShippingSpeedChange={(speed) => setShippingSpeed(speed)}
                />
              </div>

              {/* Order Summary & Basket Review: 5 columns */}
              <div className="lg:col-span-5 sticky top-6">
                <OrderSummary
                  items={items}
                  subtotal={subtotal}
                  discount={discountAmount}
                  shippingCost={finalShippingCost}
                  tax={calculatedTax}
                  total={totalAmount}
                  freeShippingThreshold={FREE_SHIPPING_THRESHOLD}
                  promoCode={promoCode}
                  setPromoCode={setPromoCode}
                  applyPromo={handleApplyPromo}
                  onRemoveItem={handleRemoveItem}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
