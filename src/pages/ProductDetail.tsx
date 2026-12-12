import { useState } from "react"
import { Link } from "react-router-dom"
import { ShieldCheck, Truck, RotateCcw, Sparkles, Check, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/shadcn/accordion"
import { Badge } from "../components/ui/Badge"
import { Button, buttonClasses } from "../components/ui/Button"
import { useCart } from "../hooks/useCart"
import { CartDrawer } from "../components/ProductDetail/CartDrawer"

interface ProductGalleryImage {
  src: string
  alt: string
  caption: string
}

const GALLERY_IMAGES: ProductGalleryImage[] = [
  {
    src: "https://picsum.photos/seed/fluted-stoneware-vessel-front/900/1050",
    alt: "Hand-thrown fluted stoneware amphora vessel bathed in morning light",
    caption: "Primary front elevation",
  },
  {
    src: "https://picsum.photos/seed/fluted-stoneware-texture-detail/900/1050",
    alt: "Close crop revealing tactile grogged clay texture and unglazed matte rim",
    caption: "Tactile grog finish and rim profile",
  },
  {
    src: "https://picsum.photos/seed/fluted-ceramic-styled-interior/900/1050",
    alt: "Vessel placed on an oiled white oak credenza beside linen drapery",
    caption: "In situ with dried botanical stems",
  },
  {
    src: "https://picsum.photos/seed/fluted-ceramic-base-stamp/900/1050",
    alt: "Underside maker stamp embossed in raw terra-slip clay",
    caption: "Studio seal pressed into foot ring",
  },
]

const FINISH_VARIANTS = [
  {
    id: "chalk-matte",
    name: "Chalk Matte",
    detail: "Warm unglazed biscuit stoneware with fine grit",
    swatchClass: "bg-stone-200 border-border",
    inStock: true,
  },
  {
    id: "raw-terracotta",
    name: "Raw Terra",
    detail: "Iron-rich reduction-fired earthen clay with blush hues",
    swatchClass: "bg-amber-800/80 border-border",
    inStock: true,
  },
  {
    id: "charcoal-reduction",
    name: "Smoked Basalt",
    detail: "Subtle pit-fired charcoal surface with soft sheen",
    swatchClass: "bg-neutral-800 border-border",
    inStock: false,
  },
]

const COMPANION_OBJECTS = [
  {
    id: "obj-lamp-traverse",
    title: "Traverse Cast Sconce",
    category: "Architectural Lighting",
    price: 340,
    image: "https://picsum.photos/seed/cast-bronze-wall-sconce/600/700",
    alt: "Solid brass and mouth-blown opal glass wall sconce",
    material: "Unlacquered cast bronze & hand-blown glass",
  },
  {
    id: "obj-dish-lunar",
    title: "Lunar Catchall Dish",
    category: "Tableware & Stoneware",
    price: 95,
    image: "https://picsum.photos/seed/stoneware-catchall-tray/600/700",
    alt: "Shallow stoneware key tray in speckled oat glaze",
    material: "Stoneware fired to cone 10",
  },
  {
    id: "obj-throw-waffle",
    title: "Merino Ridge Blanket",
    category: "Heritage Textiles",
    price: 260,
    image: "https://picsum.photos/seed/draped-wool-blanket-minimal/600/700",
    alt: "Heavyweight undyed merino wool blanket with fringed edges",
    material: "100% certified Tasmanian merino wool",
  },
]

export default function ProductDetail() {
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState(FINISH_VARIANTS[0])
  const [quantity, setQuantity] = useState(1)
  const [isAddedFeedback, setIsAddedFeedback] = useState(false)

  const {
    items,
    isOpen,
    setIsOpen,
    addToCart,
    updateQuantity,
    removeItem,
    subtotal,
    totalCount,
  } = useCart()

  const handleAddToCart = () => {
    addToCart(
      {
        id: "obj-column-vessel-01",
        name: "Column Fluted Amphora",
        edition: "Studio Batch No. 14",
        price: 215,
        image: GALLERY_IMAGES[0].src,
        variant: selectedVariant.name,
      },
      quantity
    )
    setIsAddedFeedback(true)
    setTimeout(() => setIsAddedFeedback(false), 2400)
  }

  const handleCompanionAdd = (comp: typeof COMPANION_OBJECTS[0]) => {
    addToCart(
      {
        id: comp.id,
        name: comp.title,
        edition: "Open Studio Edition",
        price: comp.price,
        image: comp.image,
        variant: "Standard",
      },
      1
    )
  }

  return (
    <div className="bg-background text-foreground selection:bg-accent selection:text-accent-foreground min-h-dvh">
      {/* Sticky utility bar for cart access & quiet reassurance */}
      <div className="border-b border-border/70 bg-background/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between text-xs font-body">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">
              Atelier
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/catalog" className="hover:text-foreground transition-colors">
              Objects & Ceramics
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-foreground font-medium truncate max-w-[140px] sm:max-w-none">
              Column Fluted Amphora
            </span>
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors py-1 px-2.5 rounded-ui border border-border/80 bg-card/60"
            aria-label={`Open shopping cart with ${totalCount} items`}
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-medium">Bag</span>
            <span className="bg-primary text-primary-foreground rounded-full px-1.5 py-0.2 text-[10px] font-semibold tabular-nums">
              {totalCount}
            </span>
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-20 sm:space-y-28">
        {/* SECTION 1: Dual-column product view */}
        <section aria-labelledby="product-title" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Column A: Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/5] bg-muted/20 border border-border rounded-ui overflow-hidden shadow-xs">
              <img
                src={GALLERY_IMAGES[activeImageIndex].src}
                alt={GALLERY_IMAGES[activeImageIndex].alt}
                width={900}
                height={1050}
                className="w-full h-full object-cover transition-opacity duration-300"
                fetchPriority="high"
              />
              <div className="absolute bottom-3 left-3 bg-background/85 backdrop-blur-xs px-3 py-1 rounded-ui text-xs font-body text-muted-foreground border border-border/60">
                {GALLERY_IMAGES[activeImageIndex].caption}
              </div>
            </div>

            {/* Thumbnail selector */}
            <div className="grid grid-cols-4 gap-3">
              {GALLERY_IMAGES.map((img, idx) => {
                const isActive = activeImageIndex === idx
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-square rounded-ui overflow-hidden border transition text-left group focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "border-primary ring-1 ring-primary"
                        : "border-border hover:border-muted-foreground/60 opacity-80 hover:opacity-100"
                    }`}
                    aria-label={`View angle ${idx + 1}: ${img.caption}`}
                    aria-current={isActive ? "true" : "false"}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={160}
                      height={160}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                )
              })}
            </div>

            <div className="p-4 rounded-ui bg-card border border-border/70 text-xs text-muted-foreground leading-relaxed flex items-start gap-3">
              <Sparkles className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Each vessel is wheel-thrown individually in our Lisbon studio. Tonal gradations,
                micro-pinholes, and gentle irregularities are intentional markers of human hands.
              </p>
            </div>
          </div>

          {/* Column B: Purchase Console */}
          <div className="lg:col-span-5 space-y-7 lg:sticky lg:top-20">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-xs uppercase tracking-wider font-body">
                  Studio Batch 14
                </Badge>
                <span className="text-xs text-muted-foreground">Limited kiln run of 48</span>
              </div>
              <h1 id="product-title" className="font-heading text-4xl sm:text-5xl tracking-tight text-foreground">
                Column Fluted Amphora
              </h1>
              <div className="mt-3 flex items-baseline gap-3">
                <p className="text-2xl font-body font-medium tabular-nums text-foreground">
                  $215
                </p>
                <span className="text-xs text-muted-foreground">USD · Free domestic carbon-neutral freight</span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground max-w-prose">
              Conceived as an ode to Doric architectural order, this architectural amphora balances
              rhythmic exterior fluting against a generously weighted base. Fired to vitrification,
              it comfortably holds tall dried grass stems or fresh spring branches with full water retention.
            </p>

            {/* Variant selector */}
            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-medium text-foreground uppercase tracking-wide">
                  Finish: <span className="text-muted-foreground font-normal">{selectedVariant.name}</span>
                </span>
                <span className="text-muted-foreground">
                  {selectedVariant.inStock ? "Available to ship" : "Pre-order only"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {FINISH_VARIANTS.map((v) => {
                  const isSelected = selectedVariant.id === v.id
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`flex items-start gap-3.5 p-3 rounded-ui border text-left transition focus-visible:ring-2 focus-visible:ring-ring ${
                        isSelected
                          ? "border-primary bg-primary/5 shadow-xs"
                          : "border-border hover:border-foreground/40 bg-card/40"
                      }`}
                    >
                      <span
                        className={`h-5 w-5 rounded-full shrink-0 border mt-0.5 shadow-inner ${v.swatchClass}`}
                        aria-hidden="true"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground">{v.name}</span>
                          {!v.inStock && (
                            <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                              Waitlist
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                          {v.detail}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Quantity Selector + Add to Cart */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-border rounded-ui bg-card h-12 px-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="h-10 w-10 inline-flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none rounded-ui transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label="Decrease vessel quantity"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center font-body text-sm font-medium tabular-nums text-foreground">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(8, q + 1))}
                    disabled={quantity >= 8}
                    className="h-10 w-10 inline-flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none rounded-ui transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label="Increase vessel quantity"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  className="flex-1 h-12 text-sm font-medium justify-center gap-2"
                  onClick={handleAddToCart}
                >
                  {isAddedFeedback ? (
                    <>
                      <Check className="h-4 w-4 animate-in fade-in" aria-hidden="true" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Add to Bag · ${(215 * quantity).toLocaleString()}
                      </span>
                    </>
                  )}
                </Button>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
                <Link
                  to="/checkout"
                  className="underline hover:text-foreground transition-colors font-medium"
                >
                  Or jump directly to instant checkout
                </Link>
                <span>Stocked in limited quantities</span>
              </div>
            </div>

            {/* Trust commitments */}
            <div className="grid grid-cols-3 gap-2 border-t border-border/80 pt-5 text-center sm:text-left">
              <div className="space-y-1">
                <Truck className="h-4 w-4 text-muted-foreground mx-auto sm:mx-0" aria-hidden="true" />
                <p className="text-xs font-medium text-foreground">White-Glove Dispatch</p>
                <p className="text-[11px] text-muted-foreground">Ships in 48 hours</p>
              </div>
              <div className="space-y-1">
                <RotateCcw className="h-4 w-4 text-muted-foreground mx-auto sm:mx-0" aria-hidden="true" />
                <p className="text-xs font-medium text-foreground">30-Day In Home</p>
                <p className="text-[11px] text-muted-foreground">Trial without pressure</p>
              </div>
              <div className="space-y-1">
                <ShieldCheck className="h-4 w-4 text-muted-foreground mx-auto sm:mx-0" aria-hidden="true" />
                <p className="text-xs font-medium text-foreground">Studio Provenance</p>
                <p className="text-[11px] text-muted-foreground">Signed foot certificate</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Accordion specs */}
        <section aria-labelledby="specs-heading" className="border-t border-border pt-12 sm:pt-16">
          <div className="max-w-3xl">
            <h2 id="specs-heading" className="font-heading text-3xl sm:text-4xl text-foreground mb-8">
              Constructed with Intent
            </h2>

            <Accordion type="single" collapsible defaultValue="dimensions" className="w-full divide-y divide-border">
              <AccordionItem value="dimensions" className="py-2">
                <AccordionTrigger className="text-base sm:text-lg font-heading text-foreground hover:no-underline">
                  Dimensions & Scale
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-4 text-sm text-muted-foreground leading-relaxed space-y-3 font-body">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-card/60 p-4 rounded-ui border border-border/60">
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-foreground font-medium">Height</span>
                      <span className="text-sm tabular-nums">34.5 cm / 13.6 in</span>
                    </div>
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-foreground font-medium">Diameter (Belly)</span>
                      <span className="text-sm tabular-nums">19.2 cm / 7.5 in</span>
                    </div>
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-foreground font-medium">Mouth Opening</span>
                      <span className="text-sm tabular-nums">7.8 cm / 3.1 in</span>
                    </div>
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-foreground font-medium">Dry Tare Weight</span>
                      <span className="text-sm tabular-nums">2.85 kg / 6.3 lbs</span>
                    </div>
                  </div>
                  <p className="text-xs">
                    Measurements may fluctuate up to 3&nbsp;mm between batches due to shrinkage during high-temperature firing.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="materials" className="py-2">
                <AccordionTrigger className="text-base sm:text-lg font-heading text-foreground hover:no-underline">
                  Materials & Provenance
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-4 text-sm text-muted-foreground leading-relaxed space-y-2 font-body">
                  <p>
                    Body crafted from 100% regionally sourced Iberian grogged stoneware clay, chosen for its
                    thermal resistance, density, and natural mineral flecking.
                  </p>
                  <p>
                    Interior lined with food-grade liquid glass feldspathic glaze fired to 1240°C (Cone 7),
                    rendering it completely non-porous and watertight for fresh botanical arrangements.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="care" className="py-2">
                <AccordionTrigger className="text-base sm:text-lg font-heading text-foreground hover:no-underline">
                  Care & Maintenance Instructions
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-4 text-sm text-muted-foreground leading-relaxed space-y-2 font-body">
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                    <li>Rinse promptly after emptying standing water to prevent mineral scale rings.</li>
                    <li>Clean exterior gently with warm water, mild soap, and a natural fibre brush or soft cloth.</li>
                    <li>Avoid abrasive scouring powders, bleach, or harsh chemical detergents.</li>
                    <li>Not recommended for dishwasher use; hand washing preserves unglazed exterior texture.</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="delivery" className="py-2">
                <AccordionTrigger className="text-base sm:text-lg font-heading text-foreground hover:no-underline">
                  Delivery Estimates & Returns
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-4 text-sm text-muted-foreground leading-relaxed space-y-2 font-body">
                  <p>
                    Standard delivery delivers within 3 to 5 business days across continental regions.
                    Each piece is cradled in biodegradable molded pulp cushions and recycled double-wall corrugated cartons.
                  </p>
                  <p>
                    We welcome returns within 30 days of arrival in original studio packaging. Return shipping labels
                    are provided on request with no restocking deduction.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* SECTION 3: Paired objects companion carousel */}
        <section aria-labelledby="paired-heading" className="border-t border-border pt-12 sm:pt-16 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <h2 id="paired-heading" className="font-heading text-3xl sm:text-4xl text-foreground">
                You May Also Appreciate
              </h2>
            </div>
            <Link
              to="/catalog"
              className={buttonClasses("outline", "sm", "self-start sm:self-auto gap-2")}
            >
              <span>View Full Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {COMPANION_OBJECTS.map((comp) => (
              <article
                key={comp.id}
                className="group flex flex-col justify-between bg-card rounded-ui border border-border overflow-hidden hover:border-foreground/30 transition duration-200"
              >
                <div>
                  <div className="aspect-[4/5] bg-muted/20 overflow-hidden relative">
                    <img
                      src={comp.image}
                      alt={comp.alt}
                      width={600}
                      height={700}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-[11px] font-medium bg-background/90 backdrop-blur-xs text-foreground px-2 py-0.5 rounded border border-border/50">
                        {comp.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="font-heading text-xl text-foreground group-hover:text-primary transition-colors">
                        {comp.title}
                      </h3>
                      <span className="font-body text-sm font-medium tabular-nums text-foreground shrink-0">
                        ${comp.price}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {comp.material}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="w-full justify-center text-xs"
                    onClick={() => handleCompanionAdd(comp)}
                  >
                    <Plus className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                    Quick Add to Bag
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={items}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        subtotal={subtotal}
      />
    </div>
  )
}
