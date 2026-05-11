import { create } from 'zustand'

export const useUIStore = create((set) => ({
  isCartDrawerOpen: false,
  isQuickViewOpen: false,
  quickViewProductId: null,
  toast: { message: '', type: 'success', visible: false },

  openCartDrawer: () => set({ isCartDrawerOpen: true }),
  closeCartDrawer: () => set({ isCartDrawerOpen: false }),

  openQuickView: (productId) => set({ isQuickViewOpen: true, quickViewProductId: productId }),
  closeQuickView: () => set({ isQuickViewOpen: false, quickViewProductId: null }),

  showToast: (message, type = 'success') => set({ toast: { message, type, visible: true } }),
  hideToast: () => set((state) => ({ toast: { ...state.toast, visible: false } })),
}))
