import { useState, useMemo } from "react"
import { Link } from "react-router-dom"
import { SlidersHorizontal, ShoppingBag, Check, RotateCcw, Sparkles, ArrowRight } from "lucide-react"
import { Section, Container } from "../components/ui/Section"
import { Badge } from "../components/ui/Badge"
import { Button, buttonClasses } from "../components/ui/Button"
import { Slider } from "../components/shadcn/slider"
import { useCart } from "../hooks/useCart"
import { CartDrawer } from "../components/Catalog/CartDrawer"
import { PRODUCTS, CatalogProduct } from "../components/Catalog/data"

type CategoryFilter = "all" | "lighting" | "ceramics" | "textiles"
type SortOption = "popular" | "price-asc" | "price-desc"

export default function Catalog() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all")
  const [selectedMaterial, setSelectedMaterial] = useState<string>("all")
  const [maxPrice, setMaxPrice] = useState<number>(450)
  const [inStockOnly, setInStockOnly] = useState<boolean>(false)
  const [sortOption, setSortOption] = useState<SortOption>("popular")
  
  // Track selected variant per product card (keyed by product id)
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({})
  
  // Cart drawer controls
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null)
  
  const { items, addItem, updateQuantity, removeItem, totalCount, subtotal } = useCart()

  const materials = useMemo(() => {
    return Array.from(new Set(PRODUCTS.map((p) => p.material)))
  }, [])

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false
      if (selectedMaterial !== "all" && item.material !== selectedMaterial) return false
      if (item.price > maxPrice) return false
      if (inStockOnly && !item.inStock) return false
      return true
    }).sort((a, b) => {
      if (sortOption === "popular") return b.popularity - a.popularity
      if (sortOption === "price-asc") return a.price - b.price
      if (sortOption === "price-desc") return b.price - a.price
      return 0
    })
  }, [selectedCategory, selectedMaterial, maxPrice, inStockOnly, sortOption])

  const handleSelectVariant = (productId: string, variantIndex: number) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [productId]: variantIndex,
    }))
  }

  const handleAddToCart = (product: CatalogProduct) => {
    const variantIndex = selectedVariants[product.id] ?? 0
    const chosenVariant = product.variants[variantIndex]

    addItem({
      id: product.id,
      name: product.title,
      variantName: chosenVariant.name,
      price: product.price,
      quantity: 1,
      imageUrl: chosenVariant.image,
    })

    setRecentlyAddedId(product.id)
    setTimeout(() => {
      setRecentlyAddedId(null)
    }, 1800)
  }

  const handleResetFilters = () => {
    setSelectedCategory("all")
    setSelectedMaterial("all")
    setMaxPrice(450)
    setInStockOnly(false)
    setSortOption("popular")
  }

  return (
    <div className="min-h-dvh bg-background text-foreground selection:bg-accent/20">
      {/* Top Banner / Heading */}
      <section className="border-b border-border bg-card/40 pt-10 pb-8 sm:pt-14 sm:pb-12">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-foreground font-normal tracking-tight">
                Objects for Intentional Living
              </h1>
              <p className="mt-3 text-muted-foreground font-body text-base sm:text-lg max-w-prose">
                Edition 04: tactile essentials formed from coarse clays, unlacquered brass, and raw Flemish flax. Made by independent European ateliers.
              </p>
            </div>

            {/* Quick Bag Trigger */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2.5 rounded-ui border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={`View shopping cart with ${totalCount} items`}
              >
                <ShoppingBag className="h-4 w-4 text-accent" />
                <span>Bag</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground tabular-nums">
                  {totalCount}
                </span>
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* 1. STICKY FILTER BAR */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-md">
        <Container>
          <div className="py-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="text-xs uppercase font-medium text-muted-foreground mr-1 hidden sm:inline">
                  Department:
                </span>
                {(
                  [
                    { id: "all", label: "All Assortment" },
                    { id: "lighting", label: "Lighting" },
                    { id: "ceramics", label: "Ceramics" },
                    { id: "textiles", label: "Textiles" },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring ${
                      selectedCategory === cat.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-card hover:text-foreground border border-border"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Material, Price, Stock & Sort Controls */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                {/* Material Select */}
                <div className="flex items-center gap-1.5">
                  <label htmlFor="material-select" className="text-xs text-muted-foreground font-medium">
                    Material:
                  </label>
                  <select
                    id="material-select"
                    value={selectedMaterial}
                    onChange={(e) => setSelectedMaterial(e.target.value)}
                    className="h-9 rounded-ui border border-border bg-card px-2.5 text-xs sm:text-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <option value="all">Every Medium</option>
                    {materials.map((mat) => (
                      <option key={mat} value={mat}>
                        {mat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Range Slider */}
                <div className="flex items-center gap-2.5 min-w-[150px] sm:min-w-[170px]">
                  <label htmlFor="price-slider" className="text-xs text-muted-foreground whitespace-nowrap">
                    Under <span className="text-foreground font-semibold tabular-nums">${maxPrice}</span>
                  </label>
                  <Slider
                    id="price-slider"
                    value={[maxPrice]}
                    onValueChange={(val) => setMaxPrice(val[0])}
                    min={100}
                    max={450}
                    step={10}
                    className="w-24 sm:w-28"
                    aria-label="Filter maximum price"
                  />
                </div>

                {/* In Stock Switch */}
                <label className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm text-foreground select-none">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-primary accent-primary focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <span>Ready to Ship</span>
                </label>

                {/* Sorting Select */}
                <div className="flex items-center gap-1.5 border-l border-border pl-3">
                  <label htmlFor="sort-select" className="sr-only">
                    Sort products
                  </label>
                  <select
                    id="sort-select"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as SortOption)}
                    aria-label="Sort products by"
                    className="h-9 rounded-ui border border-border bg-card px-2.5 text-xs sm:text-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <option value="popular">Curator's Choice</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Count & Clear */}
            <div className="flex items-center justify-between pt-3 text-xs text-muted-foreground border-t border-border/50 mt-3">
              <p>
                Showing <span className="font-semibold text-foreground tabular-nums">{filteredProducts.length}</span> handcrafted objects
              </p>
              {(selectedCategory !== "all" || selectedMaterial !== "all" || maxPrice < 450 || inStockOnly) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-xs text-accent hover:underline focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset filters
                </button>
              )}
            </div>
          </div>
        </Container>
      </header>

      {/* 2. PRODUCT COLLECTION GRID */}
      <Section className="py-10 sm:py-16">
        {filteredProducts.length === 0 ? (
          <div className="mx-auto max-w-md py-16 text-center">
            <SlidersHorizontal className="mx-auto h-8 w-8 text-muted-foreground/60" />
            <h2 className="mt-4 font-heading text-2xl text-foreground">No matching pieces found</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Try loosening your filters or resetting the price threshold to browse the full studio reserve.
            </p>
            <Button
              variant="outline"
              className="mt-6"
              onClick={handleResetFilters}
            >
              Reset all filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const activeVariantIndex = selectedVariants[product.id] ?? 0
              const activeVariant = product.variants[activeVariantIndex] || product.variants[0]
              const secondaryImage = product.variants[1]?.image || product.variants[0].image
              const isAdded = recentlyAddedId === product.id

              return (
                <article
                  key={product.id}
                  className="group relative flex flex-col justify-between rounded-ui bg-card border border-border p-3 transition-colors hover:border-foreground/30"
                >
                  <div>
                    {/* Visual Media Container with Hover Swap */}
                    <div className="relative aspect-4/5 w-full overflow-hidden rounded-ui bg-muted">
                      <img
                        src={activeVariant.image}
                        alt={`${product.title} in ${activeVariant.name}`}
                        width={700}
                        height={840}
                        className="h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                      />
                      <img
                        src={secondaryImage}
                        alt={`${product.title} detail angle`}
                        width={700}
                        height={840}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />

                      {/* Status Badges */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                        {!product.inStock ? (
                          <Badge variant="outline" className="bg-background/90 backdrop-blur-xs text-[11px] font-medium border-border">
                            Made to Order
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="bg-background/90 text-foreground backdrop-blur-xs text-[11px] font-medium border border-border/40">
                            Available Now
                          </Badge>
                        )}
                      </div>

                      <span className="absolute bottom-3 right-3 text-[11px] font-mono tracking-tight bg-background/80 backdrop-blur-xs px-2 py-0.5 rounded-sm text-muted-foreground border border-border/30">
                        {product.material}
                      </span>
                    </div>

                    {/* Metadata & Description */}
                    <div className="mt-4 flex flex-col gap-1">
                      <div className="flex items-baseline justify-between">
                        <Link
                          to="/product"
                          className="font-heading text-xl text-foreground hover:underline decoration-1 underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
                        >
                          {product.title}
                        </Link>
                        <span className="font-body text-base font-medium tabular-nums text-foreground">
                          ${product.price}
                        </span>
                      </div>

                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Variant Swatches */}
                    {product.variants.length > 1 && (
                      <div className="mt-3 flex items-center gap-2">
                        <span className="text-[11px] text-muted-foreground">Finish:</span>
                        <div className="flex items-center gap-1.5" role="radiogroup" aria-label={`${product.title} finish options`}>
                          {product.variants.map((variant, idx) => (
                            <button
                              key={variant.name}
                              type="button"
                              onClick={() => handleSelectVariant(product.id, idx)}
                              role="radio"
                              aria-checked={activeVariantIndex === idx}
                              aria-label={`Select ${variant.name} finish`}
                              className={`h-5 w-5 rounded-full border p-0.5 transition-transform focus-visible:ring-2 focus-visible:ring-ring ${
                                activeVariantIndex === idx
                                  ? "border-foreground scale-110"
                                  : "border-transparent opacity-70 hover:opacity-100"
                              }`}
                            >
                              <span
                                className={`block h-full w-full rounded-full ${variant.colorClass} border border-border/40`}
                              />
                            </button>
                          ))}
                        </div>
                        <span className="text-[11px] text-muted-foreground font-mono">
                          {activeVariant.name}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-5 pt-3 border-t border-border flex items-center justify-between gap-2">
                    <span className="text-[11px] text-muted-foreground font-mono">
                      {product.dimensions}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                      className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-ui px-4 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring ${
                        isAdded
                          ? "bg-accent text-accent-foreground"
                          : product.inStock
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "bg-muted text-muted-foreground cursor-not-allowed"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Added to Tray</span>
                        </>
                      ) : product.inStock ? (
                        <>
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>Add to Tray</span>
                        </>
                      ) : (
                        "Backorder Only"
                      )}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </Section>

      {/* 3. EDITORIAL HIGHLIGHT INSET */}
      <section aria-labelledby="collaboration-heading" className="border-t border-border bg-card/60 py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Visual Diptych */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://picsum.photos/seed/artisan-hands-ceramic-wheel/600/750"
                  alt="Ceramist hands shaping a raw grogged stoneware basin on spinning pottery wheel"
                  width={600}
                  height={750}
                  loading="lazy"
                  className="w-full aspect-4/5 rounded-ui object-cover border border-border shadow-xs"
                />
                <div className="p-4 rounded-ui bg-background border border-border">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-mono">Batch 08 / Limited Run</p>
                  <p className="font-heading text-lg text-foreground mt-1">Kiln No. 4 · Bornholm</p>
                </div>
              </div>

              <div className="pt-8 sm:pt-12 space-y-4">
                <img
                  src="https://picsum.photos/seed/minimal-interior-sculptural-objects/600/750"
                  alt="Architectural living room with low plaster plinth and sculptural brass lamp"
                  width={600}
                  height={750}
                  loading="lazy"
                  className="w-full aspect-4/5 rounded-ui object-cover border border-border shadow-xs"
                />
                <p className="text-xs text-muted-foreground italic leading-relaxed px-1">
                  "Objects should cultivate quietness rather than demanding attention."
                </p>
              </div>
            </div>

            {/* Editorial Narrative */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent mb-3">
                <Sparkles className="h-4 w-4" />
                <span>Artisan Monograph</span>
              </div>

              <h2 id="collaboration-heading" className="font-heading text-3xl sm:text-4xl text-foreground leading-tight tracking-tight">
                Studio Vesterbro × Atelier Objects
              </h2>

              <p className="mt-4 font-body text-muted-foreground leading-relaxed text-sm sm:text-base">
                Our latest workshop series emerges from a three-month residency on the Danish island of Bornholm. Each vessel is shaped from locally dug feldspar clay, left unglazed on the outer mantle, and wood-fired over 48 continuous hours using windfall pine.
              </p>

              <div className="mt-6 border-y border-border py-4 grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs text-muted-foreground font-mono">Release Quantity</span>
                  <span className="font-heading text-xl text-foreground">75 numbered units</span>
                </div>
                <div>
                  <span className="block text-xs text-muted-foreground font-mono">Firing Duration</span>
                  <span className="font-heading text-xl text-foreground">48 hours anagama</span>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/product"
                  className={buttonClasses("primary", "md", "gap-2 justify-center")}
                >
                  Inspect the Collaboration
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/checkout"
                  className={buttonClasses("outline", "md", "justify-center")}
                >
                  Direct Checkout
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Cross-page cart drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        onUpdateQty={updateQuantity}
        onRemove={removeItem}
        subtotal={subtotal}
      />
    </div>
  )
}
