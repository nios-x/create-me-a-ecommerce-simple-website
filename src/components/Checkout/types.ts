export interface CartItem {
  id: string
  name: string
  variant: string
  price: number
  quantity: number
  image: string
}

export interface ShippingDetails {
  email: string
  firstName: string
  lastName: string
  address: string
  apartment?: string
  city: string
  postalCode: string
  country: string
  shippingSpeed: 'standard' | 'express'
  paymentMethod: 'card' | 'wire'
  cardNumber?: string
  cardExpiry?: string
  cardCvc?: string
}

export interface PlacedOrder {
  orderId: string
  date: string
  items: CartItem[]
  subtotal: number
  discount: number
  shippingCost: number
  tax: number
  total: number
  shipping: ShippingDetails
  promoCodeApplied?: string
}
