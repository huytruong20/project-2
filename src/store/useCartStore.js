import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from '../config/constants'

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      promoCode: null,
      promoDiscount: 0,

      addItem: (product, size, quantity = 1) => {
        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === product.id && item.size === size
          )
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id && item.size === size
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            }
          }
          return {
            items: [
              ...state.items,
              {
                productId: product.id,
                name: product.name,
                brand: product.brand,
                image: product.images?.main || '',
                size,
                quantity,
                price: product.price,
                originalPrice: product.originalPrice,
                slug: product.slug,
              },
            ],
          }
        })
      },

      removeItem: (productId, size) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.productId === productId && item.size === size)
          ),
        }))
      },

      updateQuantity: (productId, size, quantity) => {
        if (quantity < 1) return
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId && item.size === size
              ? { ...item, quantity }
              : item
          ),
        }))
      },

      applyPromoCode: (code, discount) => {
        set({ promoCode: code, promoDiscount: discount })
      },

      removePromoCode: () => {
        set({ promoCode: null, promoDiscount: 0 })
      },

      clearCart: () => {
        set({ items: [], promoCode: null, promoDiscount: 0 })
      },

      totalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0)
      },

      subtotal: () => {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      },

      shippingCost: () => {
        const subtotal = get().subtotal()
        return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
      },

      grandTotal: () => {
        return get().subtotal() - get().promoDiscount + get().shippingCost()
      },
    }),
    { name: 'huytruongstore-cart' }
  )
)
