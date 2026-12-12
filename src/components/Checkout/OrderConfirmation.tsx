import { Link } from "react-router-dom"
import { Sparkles as CheckCircle2, Download, PackageCheck, Printer, ArrowLeft } from "lucide-react"
import { PlacedOrder } from "./types"

interface OrderConfirmationProps {
  order: PlacedOrder
  onReset: () => void
}

export function OrderConfirmation({ order, onReset }: OrderConfirmationProps) {
  const handlePrint = () => {
    window.print()
  }

  return (
    <article
      aria-labelledby="confirmation-heading"
      className="max-w-3xl mx-auto bg-card border border-border p-6 sm:p-10 rounded-ui shadow-sm"
    >
      <div className="text-center pb-8 border-b border-border">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h1
          id="confirmation-heading"
          className="font-heading text-3xl sm:text-4xl text-card-foreground tracking-tight"
        >
          Your acquisition is confirmed.
        </h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
          We have reserved your pieces at the studio. An itemized receipt and dispatch confirmation has been dispatched to{" "}
          <strong className="text-foreground font-medium">{order.shipping.email}</strong>.
        </p>
        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3">
          <div className="px-3.5 py-1.5 rounded-ui bg-muted/60 border border-border text-xs font-mono">
            Order Reference: <span className="font-semibold">{order.orderId}</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-ui bg-muted/60 border border-border text-xs font-mono">
            Date: {order.date}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-b border-border text-sm">
        <div>
          <h2 className="font-heading text-lg text-foreground mb-2">Delivery Destination</h2>
          <p className="text-foreground font-medium">
            {order.shipping.firstName} {order.shipping.lastName}
          </p>
          <p className="text-muted-foreground mt-0.5">{order.shipping.address}</p>
          {order.shipping.apartment && (
            <p className="text-muted-foreground">{order.shipping.apartment}</p>
          )}
          <p className="text-muted-foreground">
            {order.shipping.city}, {order.shipping.postalCode}
          </p>
          <p className="text-muted-foreground">{order.shipping.country}</p>
          <p className="text-xs text-muted-foreground mt-3 inline-flex items-center gap-1.5">
            <PackageCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>
              Method:{" "}
              {order.shipping.shippingSpeed === "express"
                ? "Priority Courier (1-2 business days)"
                : "White-Glove Standard (3-5 business days)"}
            </span>
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg text-foreground mb-2">Payment Summary</h2>
          <p className="text-muted-foreground">
            Method:{" "}
            <span className="text-foreground font-medium capitalize">
              {order.shipping.paymentMethod === "card"
                ? `Card ending in ${order.shipping.cardNumber?.slice(-4) || "8821"}`
                : "Studio Direct Wire Transfer"}
            </span>
          </p>
          <p className="text-muted-foreground mt-1">
            Status: <span className="text-emerald-800 font-medium">Authorized &amp; Cleared</span>
          </p>
          {order.promoCodeApplied && (
            <p className="text-muted-foreground mt-1">
              Promotion:{" "}
              <span className="text-foreground font-medium">{order.promoCodeApplied}</span>
            </p>
          )}
          <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
            All shipments depart our warehouse in carbon-neutral custom molded pulp packaging.
          </p>
        </div>
      </div>

      {/* Itemized Table */}
      <div className="py-6 border-b border-border">
        <h2 className="font-heading text-lg text-foreground mb-4">Itemized Manifest</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                <th scope="col" className="pb-3 font-normal">
                  Object
                </th>
                <th scope="col" className="pb-3 font-normal">
                  Variant
                </th>
                <th scope="col" className="pb-3 font-normal text-center">
                  Qty
                </th>
                <th scope="col" className="pb-3 font-normal text-right">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {order.items.map((item) => (
                <tr key={`${item.id}-${item.variant}`}>
                  <td className="py-3 font-medium text-foreground flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={44}
                      height={44}
                      className="w-11 h-11 rounded-ui object-cover border border-border shrink-0" loading="lazy" decoding="async" />
                    <span>{item.name}</span>
                  </td>
                  <td className="py-3 text-muted-foreground">{item.variant}</td>
                  <td className="py-3 text-center tabular-nums">{item.quantity}</td>
                  <td className="py-3 text-right tabular-nums font-medium">
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 pt-4 border-t border-border flex flex-col items-end gap-1.5 text-sm">
          <div className="flex justify-between w-64 text-muted-foreground">
            <span>Subtotal</span>
            <span className="tabular-nums font-medium text-foreground">
              ${order.subtotal.toFixed(2)}
            </span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between w-64 text-emerald-800">
              <span>Savings</span>
              <span className="tabular-nums font-medium">-${order.discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between w-64 text-muted-foreground">
            <span>Shipping</span>
            <span className="tabular-nums font-medium text-foreground">
              {order.shippingCost === 0 ? "Free" : `$${order.shippingCost.toFixed(2)}`}
            </span>
          </div>
          <div className="flex justify-between w-64 text-muted-foreground">
            <span>State Sales Tax</span>
            <span className="tabular-nums font-medium text-foreground">
              ${order.tax.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between w-64 pt-2 border-t border-border font-medium text-base text-foreground">
            <span>Total Paid</span>
            <span className="font-heading text-xl tabular-nums">
              ${order.total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium uppercase tracking-wider border border-border rounded-ui hover:bg-muted text-foreground transition-colors"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print Receipt
          </button>
          <button
            type="button"
            onClick={onReset}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium uppercase tracking-wider border border-border rounded-ui hover:bg-muted text-foreground transition-colors"
          >
            New Order Simulation
          </button>
        </div>

        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-xs uppercase tracking-wider font-medium rounded-ui hover:bg-primary/90 transition-colors w-full sm:w-auto justify-center"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Catalog
        </Link>
      </div>
    </article>
  )
}
