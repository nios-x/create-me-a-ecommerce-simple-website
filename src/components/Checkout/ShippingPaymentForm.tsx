import { useState } from "react"
import { Lock, CreditCard, Landmark, Sparkles as AlertCircle } from "lucide-react"
import { ShippingDetails } from "./types"

interface ShippingPaymentFormProps {
  onSubmitOrder: (details: ShippingDetails) => void
  isSubmitting: boolean
  totalAmount: number
  shippingCost: number
  onShippingSpeedChange: (speed: "standard" | "express") => void
}

interface FormErrors {
  [key: string]: string
}

export function ShippingPaymentForm({
  onSubmitOrder,
  isSubmitting,
  totalAmount,
  onShippingSpeedChange,
}: ShippingPaymentFormProps) {
  const [formData, setFormData] = useState<ShippingDetails>({
    email: "clara.vogel@atelier.example",
    firstName: "Clara",
    lastName: "Vogel",
    address: "Rue de Grenelle",
    apartment: "Appartement 4B",
    city: "Paris",
    postalCode: "75007",
    country: "France",
    shippingSpeed: "standard",
    paymentMethod: "card",
    cardNumber: "4242 •••• •••• 8821",
    cardExpiry: "08/28",
    cardCvc: "419",
  })

  const [errors, setErrors] = useState<FormErrors>({})

  const validate = (): boolean => {
    const errs: FormErrors = {}

    if (!formData.email || !formData.email.includes("@")) {
      errs.email = "Valid correspondence email is required."
    }
    if (!formData.firstName.trim()) {
      errs.firstName = "First name is required."
    }
    if (!formData.lastName.trim()) {
      errs.lastName = "Last name is required."
    }
    if (!formData.address.trim()) {
      errs.address = "Street address is required."
    }
    if (!formData.city.trim()) {
      errs.city = "City is required."
    }
    if (!formData.postalCode.trim()) {
      errs.postalCode = "Postal code is required."
    }

    if (formData.paymentMethod === "card") {
      if (!formData.cardNumber || formData.cardNumber.replace(/\s+/g, "").length < 12) {
        errs.cardNumber = "Valid payment card number is required."
      }
      if (!formData.cardExpiry || !formData.cardExpiry.includes("/")) {
        errs.cardExpiry = "Expiration in MM/YY format is required."
      }
      if (!formData.cardCvc || formData.cardCvc.length < 3) {
        errs.cardCvc = "CVC code is required."
      }
    }

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onSubmitOrder(formData)
    }
  }

  const handleChange = (
    field: keyof ShippingDetails,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[field]
        return updated
      })
    }

    if (field === "shippingSpeed") {
      onShippingSpeedChange(value as "standard" | "express")
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-card border border-border p-6 sm:p-8 rounded-ui flex flex-col gap-8"
      aria-label="Shipping and Simulated Payment Details"
    >
      {/* Contact Section */}
      <section aria-labelledby="contact-heading">
        <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
          <h2 id="contact-heading" className="font-heading text-xl text-card-foreground">
            1. Client Contact
          </h2>
          <span className="text-xs text-muted-foreground uppercase tracking-widest font-mono">
            Step 1 of 2
          </span>
        </div>

        <div>
          <label htmlFor="checkout-email" className="block text-xs uppercase tracking-wider font-medium text-foreground mb-1.5">
            Email Address for Order Confirmation
          </label>
          <input
            id="checkout-email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="curator@residence.example"
            className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-ui text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "checkout-email-error" : undefined}
          />
          {errors.email && (
            <p id="checkout-email-error" className="flex items-center gap-1 text-xs text-red-700 mt-1.5 font-medium">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>
      </section>

      {/* Shipping Address Section */}
      <section aria-labelledby="shipping-heading">
        <div className="border-b border-border pb-3 mb-4">
          <h2 id="shipping-heading" className="font-heading text-xl text-card-foreground">
            2. Delivery Destination
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="first-name" className="block text-xs uppercase tracking-wider font-medium text-foreground mb-1.5">
              First Name
            </label>
            <input
              id="first-name"
              type="text"
              autoComplete="given-name"
              value={formData.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              placeholder="e.g. Maya"
              className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-ui text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={errors.firstName ? "first-name-error" : undefined}
            />
            {errors.firstName && (
              <p id="first-name-error" className="flex items-center gap-1 text-xs text-red-700 mt-1.5 font-medium">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.firstName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="last-name" className="block text-xs uppercase tracking-wider font-medium text-foreground mb-1.5">
              Last Name
            </label>
            <input
              id="last-name"
              type="text"
              autoComplete="family-name"
              value={formData.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              placeholder="e.g. Lin"
              className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-ui text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-invalid={Boolean(errors.lastName)}
              aria-describedby={errors.lastName ? "last-name-error" : undefined}
            />
            {errors.lastName && (
              <p id="last-name-error" className="flex items-center gap-1 text-xs text-red-700 mt-1.5 font-medium">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.lastName}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="address-line" className="block text-xs uppercase tracking-wider font-medium text-foreground mb-1.5">
              Street &amp; District
            </label>
            <input
              id="address-line"
              type="text"
              autoComplete="street-address"
              value={formData.address}
              onChange={(e) => handleChange("address", e.target.value)}
              placeholder="Street and district name"
              className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-ui text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? "address-error" : undefined}
            />
            {errors.address && (
              <p id="address-error" className="flex items-center gap-1 text-xs text-red-700 mt-1.5 font-medium">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.address}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="apartment" className="block text-xs uppercase tracking-wider font-medium text-foreground mb-1.5">
              Suite / Studio / Floor (Optional)
            </label>
            <input
              id="apartment"
              type="text"
              value={formData.apartment || ""}
              onChange={(e) => handleChange("apartment", e.target.value)}
              placeholder="Studio 3B"
              className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-ui text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <div>
            <label htmlFor="city" className="block text-xs uppercase tracking-wider font-medium text-foreground mb-1.5">
              City / Municipality
            </label>
            <input
              id="city"
              type="text"
              autoComplete="address-level2"
              value={formData.city}
              onChange={(e) => handleChange("city", e.target.value)}
              placeholder="e.g. Kyoto"
              className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-ui text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? "city-error" : undefined}
            />
            {errors.city && (
              <p id="city-error" className="flex items-center gap-1 text-xs text-red-700 mt-1.5 font-medium">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.city}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="postal-code" className="block text-xs uppercase tracking-wider font-medium text-foreground mb-1.5">
              Postal / Zip Code
            </label>
            <input
              id="postal-code"
              type="text"
              autoComplete="postal-code"
              value={formData.postalCode}
              onChange={(e) => handleChange("postalCode", e.target.value)}
              placeholder="e.g. 600-8001"
              className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-ui text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-invalid={Boolean(errors.postalCode)}
              aria-describedby={errors.postalCode ? "postal-code-error" : undefined}
            />
            {errors.postalCode && (
              <p id="postal-code-error" className="flex items-center gap-1 text-xs text-red-700 mt-1.5 font-medium">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.postalCode}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="country" className="block text-xs uppercase tracking-wider font-medium text-foreground mb-1.5">
              Country / Region
            </label>
            <select
              id="country"
              value={formData.country}
              onChange={(e) => handleChange("country", e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-ui text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="France">France</option>
              <option value="Japan">Japan</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Denmark">Denmark</option>
              <option value="Germany">Germany</option>
            </select>
          </div>
        </div>

        {/* Shipping Method radio */}
        <fieldset className="mt-5 border border-border/80 p-4 rounded-ui bg-muted/20">
          <legend className="text-xs font-medium uppercase tracking-wider text-muted-foreground px-1">
            Dispatch Velocity
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
            <label
              className={`flex items-start gap-3 p-3 rounded-ui border cursor-pointer transition-colors ${
                formData.shippingSpeed === "standard"
                  ? "border-primary bg-primary/5"
                  : "border-border bg-background"
              }`}
            >
              <input
                type="radio"
                name="shippingSpeed"
                value="standard"
                checked={formData.shippingSpeed === "standard"}
                onChange={() => handleChange("shippingSpeed", "standard")}
                className="mt-0.5 accent-primary"
              />
              <div>
                <span className="block text-sm font-medium text-foreground">
                  Studio Ground Courier
                </span>
                <span className="block text-xs text-muted-foreground mt-0.5">
                  3-5 business days · Complimentary over $200
                </span>
              </div>
            </label>

            <label
              className={`flex items-start gap-3 p-3 rounded-ui border cursor-pointer transition-colors ${
                formData.shippingSpeed === "express"
                  ? "border-primary bg-primary/5"
                  : "border-border bg-background"
              }`}
            >
              <input
                type="radio"
                name="shippingSpeed"
                value="express"
                checked={formData.shippingSpeed === "express"}
                onChange={() => handleChange("shippingSpeed", "express")}
                className="mt-0.5 accent-primary"
              />
              <div>
                <span className="block text-sm font-medium text-foreground">
                  Express Archival Freight
                </span>
                <span className="block text-xs text-muted-foreground mt-0.5">
                  1-2 business days · +$25.00
                </span>
              </div>
            </label>
          </div>
        </fieldset>
      </section>

      {/* Simulated Payment Section */}
      <section aria-labelledby="payment-heading">
        <div className="border-b border-border pb-3 mb-4 flex items-center justify-between">
          <h2 id="payment-heading" className="font-heading text-xl text-card-foreground">
            3. Simulated Payment
          </h2>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Lock className="h-3 w-3 text-primary" aria-hidden="true" />
            256-bit Sandbox
          </span>
        </div>

        <div className="flex gap-3 mb-4">
          <button
            type="button"
            onClick={() => handleChange("paymentMethod", "card")}
            className={`flex-1 py-2.5 px-3 border rounded-ui text-xs font-medium uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${
              formData.paymentMethod === "card"
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            <CreditCard className="h-4 w-4" aria-hidden="true" />
            Payment Card
          </button>
          <button
            type="button"
            onClick={() => handleChange("paymentMethod", "wire")}
            className={`flex-1 py-2.5 px-3 border rounded-ui text-xs font-medium uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${
              formData.paymentMethod === "wire"
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            <Landmark className="h-4 w-4" aria-hidden="true" />
            Bank Transfer
          </button>
        </div>

        {formData.paymentMethod === "card" ? (
          <div className="space-y-4">
            <div>
              <label htmlFor="card-number" className="block text-xs uppercase tracking-wider font-medium text-foreground mb-1.5">
                Card Number (Pre-filled Sandbox)
              </label>
              <input
                id="card-number"
                type="text"
                inputMode="numeric"
                spellCheck={false}
                value={formData.cardNumber}
                onChange={(e) => handleChange("cardNumber", e.target.value)}
                placeholder="4242 4242 4242 4242"
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-ui text-foreground font-mono placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-invalid={Boolean(errors.cardNumber)}
                aria-describedby={errors.cardNumber ? "card-number-error" : undefined}
              />
              {errors.cardNumber && (
                <p id="card-number-error" className="flex items-center gap-1 text-xs text-red-700 mt-1.5 font-medium">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {errors.cardNumber}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="card-expiry" className="block text-xs uppercase tracking-wider font-medium text-foreground mb-1.5">
                  Expiry
                </label>
                <input
                  id="card-expiry"
                  type="text"
                  spellCheck={false}
                  value={formData.cardExpiry}
                  onChange={(e) => handleChange("cardExpiry", e.target.value)}
                  placeholder="MM/YY"
                  className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-ui text-foreground font-mono placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-invalid={Boolean(errors.cardExpiry)}
                  aria-describedby={errors.cardExpiry ? "card-expiry-error" : undefined}
                />
                {errors.cardExpiry && (
                  <p id="card-expiry-error" className="flex items-center gap-1 text-xs text-red-700 mt-1.5 font-medium">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.cardExpiry}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="card-cvc" className="block text-xs uppercase tracking-wider font-medium text-foreground mb-1.5">
                  Security Code
                </label>
                <input
                  id="card-cvc"
                  type="text"
                  inputMode="numeric"
                  spellCheck={false}
                  value={formData.cardCvc}
                  onChange={(e) => handleChange("cardCvc", e.target.value)}
                  placeholder="CVC"
                  className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-ui text-foreground font-mono placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-invalid={Boolean(errors.cardCvc)}
                  aria-describedby={errors.cardCvc ? "card-cvc-error" : undefined}
                />
                {errors.cardCvc && (
                  <p id="card-cvc-error" className="flex items-center gap-1 text-xs text-red-700 mt-1.5 font-medium">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.cardCvc}
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 bg-muted/40 rounded-ui border border-border text-xs text-muted-foreground space-y-1.5">
            <p className="font-medium text-foreground">Studio Direct Bank Routing</p>
            <p>
              An automated archival transfer invoice with IBAN instructions will be routed to{" "}
              {formData.email || "your address"} upon order placement.
            </p>
          </div>
        )}
      </section>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 px-6 bg-primary text-primary-foreground font-medium uppercase text-xs tracking-widest rounded-ui hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors disabled:opacity-60 flex items-center justify-center gap-2 min-h-11"
      >
        {isSubmitting ? (
          <span>Securing Acquisition…</span>
        ) : (
          <span>
            Authorize Acquisition &middot; ${totalAmount.toFixed(2)}
          </span>
        )}
      </button>
      <p className="text-[11px] text-center text-muted-foreground -mt-4">
        Simulation environment: no real financial cards are billed.
      </p>
    </form>
  )
}
