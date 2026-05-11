import { create } from 'zustand'

export const useFilterStore = create((set) => ({
  sortBy: 'default',
  filters: {
    categories: [],
    brands: [],
    genders: [],
    sizes: [],
    materials: [],
    priceRanges: [],
  },
  searchQuery: '',

  setSortBy: (sortBy) => set({ sortBy }),

  toggleFilter: (type, value) => {
    set((state) => {
      const current = state.filters[type] || []
      const exists = current.some((item) =>
        typeof item === 'object' ? item.id === value.id : item === value
      )
      return {
        filters: {
          ...state.filters,
          [type]: exists
            ? current.filter((item) =>
                typeof item === 'object' ? item.id !== value.id : item !== value
              )
            : [...current, value],
        },
      }
    })
  },

  clearFilters: () => {
    set({
      sortBy: 'default',
      filters: { categories: [], brands: [], genders: [], sizes: [], materials: [], priceRanges: [] },
      searchQuery: '',
    })
  },

  clearFilterType: (type) => {
    set((state) => ({
      filters: { ...state.filters, [type]: [] },
    }))
  },

  setSearchQuery: (searchQuery) => set({ searchQuery }),
}))
