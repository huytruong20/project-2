import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useOrderStore = create(
  persist(
    (set, get) => ({
      orders: [],

      createOrder: (orderData) => {
        const order = {
          ...orderData,
          status: 'pending',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((state) => ({ orders: [order, ...state.orders] }))
        return order
      },

      getOrder: (orderId) => {
        return get().orders.find((o) => o.id === orderId)
      },

      updateOrderStatus: (orderId, status) => {
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
          ),
        }))
      },
    }),
    { name: 'huytruongstore-orders' }
  )
)
