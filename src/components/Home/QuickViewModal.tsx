import { useState } from "react"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../shadcn/dialog"
import { Button } from "../ui/Button"
import { Badge } from "../ui/Badge"
import { Check, ShieldCheck, Sparkles, Box } from "lucide-react"
import { Link } from "react-router-dom"

export interface ProductItem {
  id: string
  title: string
  subtitle: string
  price: number
  category: string
  description: string
  dimensions: string
  material: string
  variants: string[]
  imageUrl: string
  secondaryImageUrl: string
}

interface QuickViewModalProps {
  product: ProductItem | null
  isOpen: boolean
  onClose: () => void
  onAddToCart: (product: ProductItem, selectedVariant: string) => void
}

export function QuickViewModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>("")
  const [addedNotice, setAddedNotice] = useState(false)

  // Keep state sync with product
  const activeVariant = selectedVariant || (product ? product.variants[0] : "")

  if (!product) return null

  const handleAdd = () => {
    onAddToCart(product, activeVariant)
    setAddedNotice(true)
    setTimeout(() => {
      setAddedNotice(false)
      onClose()
    }, 900)
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl overflow-hidden p-0 bg-background border-border">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative bg-muted">
            <img
              src={product.imageUrl}
              alt={product.title}
              width={600}
              height={700}
              className="h-full w-full object-cover max-h-[460px] md:max-h-full" loading="lazy" decoding="async" />
            <div className="absolute top-4 left-4">
              <Badge variant="secondary" className="backdrop-blur-sm bg-background/80">
                {product.category}
              </Badge>
            </div>
          </div>

          {/* Product Details */}
          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
                  {product.subtitle}
                </p>
                <DialogTitle className="font-heading text-2xl md:text-3xl mt-1 text-foreground">
                  {product.title}
                </DialogTitle>
                <p className="font-heading text-xl mt-2 text-foreground tabular-nums">
                  ${product.price.toFixed(2)}
                </p>
              </div>

              <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </DialogDescription>

              {/* Variant Selector */}
              <div className="space-y-2 pt-2 border-t border-border">
                <span className="text-xs uppercase tracking-wider font-medium text-foreground">
                  Finish: <span className="text-muted-foreground">{activeVariant}</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`px-3 py-1.5 text-xs rounded-ui border transition-colors ${
                        activeVariant === v
                          ? "border-primary bg-primary/10 text-primary font-medium"
                          : "border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-3 pt-3 text-xs border-t border-border text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Box className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{product.dimensions}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{product.material}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 mt-6 border-t border-border space-y-2">
              <Button
                variant="primary"
                size="lg"
                onClick={handleAdd}
                className="w-full justify-center"
              >
                {addedNotice ? (
                  <span className="flex items-center gap-2">
                    <Check className="h-4 w-4" /> Added to Bag
                  </span>
                ) : (
                  <span>Add to Bag · ${product.price.toFixed(0)}</span>
                )}
              </Button>

              <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Lifetime craftsmanship guarantee
                </span>
                <Link
                  to="/product"
                  className="hover:text-foreground underline underline-offset-4"
                  onClick={onClose}
                >
                  Full details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
