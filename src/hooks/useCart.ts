import { useState, useEffect } from "react"

export interface CartItem {
  id: string
  title: string
  subtitle: string
  price: number
  variant: string
  quantity: number
  imageUrl: string
}

const STORAGE_KEY = "atelier_objects_cart"

export function getCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveCartToStorage(cart: CartItem[]): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    window.dispatchEvent(new Event("atelier_cart_updated"))
  } catch {
    // Ignore storage quota errors
  }
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => getCartFromStorage())
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  useEffect(() => {
    const handleSync = () => {
      setItems(getCartFromStorage())
    }
    window.addEventListener("atelier_cart_updated", handleSync)
    window.addEventListener("storage", handleSync)
    return () => {
      window.removeEventListener("atelier_cart_updated", handleSync)
      window.removeEventListener("storage", handleSync)
    }
  }, [])

  const addItem = (item: Omit<CartItem, "quantity">, quantity = 1) => {
    setItems((prev) => {
      const matchIndex = prev.findIndex(
        (i) => i.id === item.id && i.variant === item.variant
      )
      let updated: CartItem[]
      if (matchIndex > -1) {
        updated = [...prev]
        updated[matchIndex] = {
          ...updated[matchIndex],
          quantity: updated[matchIndex].quantity + quantity,
        }
      } else {
        updated = [...prev, { ...item, quantity }]
      }
      saveCartToStorage(updated)
      return updated
    })
    setIsDrawerOpen(true)
  }

  const updateQuantity = (id: string, variant: string, delta: number) => {
    setItems((prev) => {
      const updated = prev
        .map((item) => {
          if (item.id === id && item.variant === variant) {
            const nextQty = item.quantity + delta
            return nextQty > 0 ? { ...item, quantity: nextQty } : null
          }
          return item
        })
        .filter(Boolean) as CartItem[]
      saveCartToStorage(updated)
      return updated
    })
  }

  const removeItem = (id: string, variant: string) => {
    setItems((prev) => {
      const updated = prev.filter(
        (item) => !(item.id === id && item.variant === variant)
      )
      saveCartToStorage(updated)
      return updated
    })
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  return {
    items,
    count,
    subtotal,
    isDrawerOpen,
    setIsDrawerOpen,
    addItem,
    updateQuantity,
    removeItem,
  }
}
