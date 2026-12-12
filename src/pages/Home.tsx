import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, ShoppingBag, Eye, Compass, Hammer, Sparkles, Check } from "lucide-react"
import { Button, buttonClasses } from "../components/ui/Button"
import { Badge } from "../components/ui/Badge"
import { Section, Container, SectionHeader } from "../components/ui/Section"
import { useCart } from "../hooks/useCart"
import { CartDrawer } from "../components/Home/CartDrawer"
import { QuickViewModal, ProductItem } from "../components/Home/QuickViewModal"

const HERO_VESSEL: ProductItem = {
  id: "monolith-vessel-01",
  title: "Tala Monolith Vessel",
  subtitle: "Hand-coiled tactile stoneware",
  price: 340,
  category: "Stoneware",
  description:
    "Sculptural centerpiece shaped slowly over four days in our partner studio in Kyoto. Unglazed exterior celebrates raw volcanic grog, while the interior features a waterproof bone slip.",
  dimensions: "34cm H × 22cm Ø",
  material: "Kyoto stoneware clay",
  variants: ["Volcanic Ash", "Raw Terracotta", "Pale Kaolin"],
  imageUrl: "https://picsum.photos/seed/monolith-ceramic-vessel-studio/800/1000",
  secondaryImageUrl: "https://picsum.photos/seed/textured-stoneware-pedestal-light/800/1000",
}

const CATEGORIES = [
  {
    name: "Architectural Lighting",
    description: "Honest brass, cast aluminium, and mouth-blown opal spheres designed for soft ambient dispersion.",
    count: "9 Objects",
    slug: "lighting",
    imageUrl: "https://picsum.photos/seed/warm-brass-table-lamp-linen/800/900",
    linkText: "Explore Lighting",
  },
  {
    name: "Tactile Stoneware",
    description: "Wheel-thrown and pinch-formed vessels, vessels, and footed bowls with unglazed textured skins.",
    count: "14 Objects",
    slug: "stoneware",
    imageUrl: "https://picsum.photos/seed/handcrafted-ceramic-pitcher-neutral/800/900",
    linkText: "Explore Stoneware",
  },
  {
    name: "Solid Woodcraft",
    description: "Quarter-sawn smoked oak, walnut cutting boards, and hand-planed stool seats made to patina gracefully.",
    count: "8 Objects",
    slug: "woodcraft",
    imageUrl: "https://picsum.photos/seed/sculptural-wooden-stool-minimalist/800/900",
    linkText: "Explore Woodcraft",
  },
  {
    name: "Raw Textiles",
    description: "Heavyweight Belgian linens and unbleached Merino throws woven on vintage mechanical shuttle looms.",
    count: "11 Objects",
    slug: "textiles",
    imageUrl: "https://picsum.photos/seed/folded-textured-linen-blanket/800/900",
    linkText: "Explore Textiles",
  },
]

const BESTSELLERS: ProductItem[] = [
  {
    id: "brushed-brass-sconce",
    title: "Torun Brass Desk Lantern",
    subtitle: "Machined solid brass & frosted glass",
    price: 285,
    category: "Lighting",
    description:
      "A heavy cylindrical luminaire featuring an integrated rotary dimmer. Emits a meditative 2400K candlelight-warm glow through hand-blown frosted glass.",
    dimensions: "28cm H × 14cm Ø",
    material: "Unlacquered spun brass",
    variants: ["Aged Brass", "Burnished Nickel"],
    imageUrl: "https://picsum.photos/seed/minimalist-brass-desk-lantern/700/850",
    secondaryImageUrl: "https://picsum.photos/seed/brass-sconce-detail-minimal/700/850",
  },
  {
    id: "fluted-foot-bowl",
    title: "Ochre Footed Centerpiece",
    subtitle: "Coarse grog hand-turned ceramic",
    price: 195,
    category: "Stoneware",
    description:
      "A balanced footed pedestal bowl ideal for heirloom fruit or solitary contemplation. Finished in matte mineral slip with deliberate firing marks.",
    dimensions: "18cm H × 30cm Ø",
    material: "High-fire stoneware",
    variants: ["Unglazed Ochre", "Bone White"],
    imageUrl: "https://picsum.photos/seed/coarse-clay-pedestal-bowl/700/850",
    secondaryImageUrl: "https://picsum.photos/seed/stoneware-bowl-textured-rim/700/850",
  },
  {
    id: "smoked-oak-mortar",
    title: "Kyiv Mortar & Pestle",
    subtitle: "Carved from single-block bog oak",
    price: 160,
    category: "Woodcraft",
    description:
      "Carved by third-generation woodturners from sustainably salvaged European oak. Naturally oiled with organic walnut balm for food safety.",
    dimensions: "15cm H × 15cm Ø",
    material: "Fumed European Oak",
    variants: ["Smoked Oak", "Natural Walnut"],
    imageUrl: "https://picsum.photos/seed/wooden-mortar-pestle-culinary/700/850",
    secondaryImageUrl: "https://picsum.photos/seed/hand-carved-wooden-vessel/700/850",
  },
  {
    id: "heavy-linen-drape-throw",
    title: "Normandy Heavy Linen Throw",
    subtitle: "Dense 380gsm garment-washed weave",
    price: 220,
    category: "Textiles",
    description:
      "Woven in Flanders using flax harvested from certified coastal farms. Pre-softened with stone tumbling to create an effortless architectural drape.",
    dimensions: "140cm × 200cm",
    material: "100% French Flax",
    variants: ["Natural Flax", "Charcoal Stripe", "Chalk White"],
    imageUrl: "https://picsum.photos/seed/draped-heavyweight-linen-throw/700/850",
    secondaryImageUrl: "https://picsum.photos/seed/linen-weave-close-up-detail/700/850",
  },
]

export default function Home() {
  const {
    items: cartItems,
    count: cartCount,
    subtotal: cartSubtotal,
    isDrawerOpen,
    setIsDrawerOpen,
    addItem,
    updateQuantity,
    removeItem,
  } = useCart()

  const [heroVariant, setHeroVariant] = useState(HERO_VESSEL.variants[0])
  const [heroAdded, setHeroAdded] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null)

  const handleHeroAdd = () => {
    addItem({
      id: HERO_VESSEL.id,
      title: HERO_VESSEL.title,
      subtitle: HERO_VESSEL.subtitle,
      price: HERO_VESSEL.price,
      variant: heroVariant,
      imageUrl: HERO_VESSEL.imageUrl,
    })
    setHeroAdded(true)
    setTimeout(() => setHeroAdded(false), 1500)
  }

  const handleQuickAdd = (product: ProductItem, variant?: string) => {
    addItem({
      id: product.id,
      title: product.title,
      subtitle: product.subtitle,
      price: product.price,
      variant: variant || product.variants[0],
      imageUrl: product.imageUrl,
    })
  }

  return (
    <div className="relative bg-background text-foreground selection:bg-primary/20">
      {/* Floating Cart Indicator shortcut for fast bag access */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="group flex items-center gap-3 rounded-full bg-foreground text-background px-5 py-3 shadow-xl transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          aria-label={`Open shopping cart with ${cartCount} items`}
        >
          <ShoppingBag className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          <span className="font-heading text-sm tracking-wide">
            Bag ({cartCount})
          </span>
          {cartCount > 0 && (
            <span className="text-xs text-background/80 tabular-nums border-l border-background/20 pl-2">
              ${cartSubtotal.toFixed(0)}
            </span>
          )}
        </button>
      </div>

      {/* 1. Hero Showcase Section */}
      <section
        aria-labelledby="hero-title"
        className="relative border-b border-border pt-8 pb-16 sm:py-20 lg:py-24"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Narrative & Purchase Panel */}
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-center">
              <h1
                id="hero-title"
                className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground tracking-tight leading-[1.08]"
              >
                Objects formed with deliberate restraint.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-prose">
                Every piece in our studio collection is shaped by master artisans from unrefined
                minerals, slow-growth timbers, and pure natural flax.
              </p>

              {/* Interactive hero vessel card */}
              <div className="mt-8 p-5 sm:p-6 rounded-ui bg-card border border-border space-y-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <h2 className="font-heading text-xl text-card-foreground">
                      {HERO_VESSEL.title}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {HERO_VESSEL.dimensions} · Kyoto Stoneware
                    </p>
                  </div>
                  <span className="font-heading text-2xl text-card-foreground tabular-nums">
                    ${HERO_VESSEL.price}
                  </span>
                </div>

                {/* Variant Selector */}
                <div className="space-y-2">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                    Finish: <span className="text-card-foreground">{heroVariant}</span>
                  </span>
                  <div className="flex gap-2">
                    {HERO_VESSEL.variants.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setHeroVariant(v)}
                        className={`text-xs px-3 py-1.5 rounded-ui border transition-colors ${
                          heroVariant === v
                            ? "border-primary bg-primary/10 text-primary font-medium"
                            : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    variant="primary"
                    size="md"
                    className="flex-1 justify-center"
                    onClick={handleHeroAdd}
                  >
                    {heroAdded ? (
                      <span className="flex items-center gap-2">
                        <Check className="h-4 w-4" /> Added to Bag
                      </span>
                    ) : (
                      <span>Add to Bag · ${HERO_VESSEL.price}</span>
                    )}
                  </Button>
                  <Link
                    to="/catalog"
                    className={buttonClasses("outline", "md", "justify-center")}
                  >
                    Explore Catalog
                  </Link>
                </div>
              </div>

              {/* Editorial provenance note */}
              <div className="mt-6 flex items-center gap-6 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>Plastic-free archival packaging</span>
                </div>
                <div className="flex items-center gap-2">
                  <Hammer className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>Individual potter stamp</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Feature */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative group overflow-hidden rounded-ui bg-muted shadow-sm">
                <img
                  src={HERO_VESSEL.imageUrl}
                  alt="Tala Monolith hand-coiled stoneware vessel sitting on an architectural concrete plinth"
                  width={800}
                  height={1000}
                  className="w-full h-[380px] sm:h-[500px] lg:h-[620px] object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between pointer-events-none">
                  <span className="text-xs uppercase tracking-widest text-background bg-foreground/80 backdrop-blur-sm px-3 py-1 rounded-ui">
                    Object № 001 · Hand-coiled
                  </span>
                  <Link
                    to="/product"
                    className="pointer-events-auto text-xs uppercase tracking-wider text-background hover:underline underline-offset-4 bg-foreground/80 backdrop-blur-sm px-3 py-1 rounded-ui"
                  >
                    Read vessel notes
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Curated Categories Visual Grid */}
      <Section className="py-14 sm:py-24 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl text-foreground">
              Curated by Medium
            </h2>
            <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground font-medium">
              Taxonomy of Forms
            </p>
          </div>
          <Link
            to="/catalog"
            className="group inline-flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
          >
            <span>View all 42 inventory pieces</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <Link
              key={cat.slug}
              to="/catalog"
              className="group flex flex-col rounded-ui bg-card border border-border overflow-hidden hover:border-foreground/30 transition-colors"
            >
              <div className="relative aspect-[4/5] bg-muted overflow-hidden">
                <img
                  src={cat.imageUrl}
                  alt={`${cat.name} object collection`}
                  width={800}
                  height={900}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
                <div className="absolute top-3 right-3">
                  <Badge variant="outline" className="bg-background/80 backdrop-blur-sm border-border text-foreground">
                    {cat.count}
                  </Badge>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-xl text-card-foreground group-hover:text-primary transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-medium text-foreground">
                  <span>{cat.linkText}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* 3. Bestsellers Item Collection */}
      <Section className="py-14 sm:py-24 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl text-foreground">
              Studio Essentials
            </h2>
            <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground font-medium">
              Permanent Collection
            </p>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm">
            Proven objects repeatedly specified by interior architects for residential retreats and serene living spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BESTSELLERS.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col rounded-ui bg-card border border-border overflow-hidden"
            >
              <div className="relative aspect-square bg-muted overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  width={700}
                  height={850}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />

                {/* Quick actions overlay */}
                <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(product)}
                    className="flex-1 bg-background/90 hover:bg-background backdrop-blur-sm text-foreground text-xs py-2 rounded-ui border border-border shadow-sm flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Quick View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(product)}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs px-3 py-2 rounded-ui shadow-sm flex items-center justify-center transition-colors"
                    aria-label={`Directly add ${product.title} to bag`}
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{product.category}</span>
                    <span className="font-heading text-sm text-card-foreground tabular-nums">
                      ${product.price}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg text-card-foreground mt-1">
                    <Link to="/product" className="hover:text-primary transition-colors">
                      {product.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {product.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    {product.variants.length} finishes
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(product)}
                    className="text-primary hover:underline underline-offset-4 font-medium"
                  >
                    + Rapid Bag
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/catalog"
            className={buttonClasses("outline", "lg")}
          >
            Explore Complete Inventory · 42 Objects
          </Link>
        </div>
      </Section>

      {/* 4. Craft & Provenance Story */}
      <section
        aria-labelledby="craft-story-title"
        className="py-14 sm:py-24 bg-card/40"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] rounded-ui overflow-hidden bg-muted">
                <img
                  src="https://picsum.photos/seed/artisan-hands-turning-wet-clay/900/675"
                  alt="Ceramicist hand-throwing a vessel at a wooden kick-wheel in the morning sun"
                  width={900}
                  height={675}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground px-1">
                <span>Master potter studio, Kyoto Prefecture</span>
                <span>Fired with reclaimed split pine</span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-6 space-y-6">
              <div>
                <h2
                  id="craft-story-title"
                  className="font-heading text-3xl sm:text-4xl text-foreground leading-tight"
                >
                  Honoring the irregular mark of the human hand.
                </h2>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground font-medium">
                  Studio Principles
                </p>
              </div>

              <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
                <p>
                  In a market saturated with disposable cast polymers, Atelier Objects chooses
                  mineral permanence. We collaborate exclusively with multi-generational guilds
                  who work at the natural rhythm of clay drying, wood seasoning, and metal annealing.
                </p>
                <p>
                  No synthetic glazes, no industrial plastics, and no seasonal obsolescence. Each
                  object carries intentional weight, tactile topography, and an architectural
                  presence created to anchor the sensory experience of your domestic space.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div>
                  <p className="font-heading text-2xl text-foreground">100%</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Traceable natural materials from regional suppliers
                  </p>
                </div>
                <div>
                  <p className="font-heading text-2xl text-foreground">Single Run</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Numbered kiln batches with artisan signature card
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/catalog"
                  className={buttonClasses("primary", "md", "gap-2")}
                >
                  <span>Explore the Guild Works</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, variant) => addItem({
          id: p.id,
          title: p.title,
          subtitle: p.subtitle,
          price: p.price,
          variant,
          imageUrl: p.imageUrl,
        })}
      />

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        items={cartItems}
        subtotal={cartSubtotal}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />
    </div>
  )
}
