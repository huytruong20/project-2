export function filterProducts(products, filters) {
  return products.filter((product) => {
    if (filters.categories?.length > 0 && !filters.categories.includes(product.category)) {
      return false
    }
    if (filters.brands?.length > 0 && !filters.brands.includes(product.brand)) {
      return false
    }
    if (filters.genders?.length > 0 && !filters.genders.includes(product.gender)) {
      return false
    }
    if (filters.sizes?.length > 0 && !product.sizes?.some((s) => filters.sizes.includes(s))) {
      return false
    }
    if (filters.materials?.length > 0 && !filters.materials.includes(product.material)) {
      return false
    }
    if (filters.priceRanges?.length > 0) {
      const matchesPrice = filters.priceRanges.some((range) => {
        return product.price >= range.min && product.price < range.max
      })
      if (!matchesPrice) return false
    }
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      const searchable = `${product.name} ${product.brand} ${product.category}`.toLowerCase()
      if (!searchable.includes(query)) return false
    }
    return true
  })
}

export function sortProducts(products, sortBy) {
  const sorted = [...products]
  switch (sortBy) {
    case 'name-asc':
      return sorted.sort((a, b) => a.name.localeCompare(b.name, 'vi'))
    case 'name-desc':
      return sorted.sort((a, b) => b.name.localeCompare(a.name, 'vi'))
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'newest':
      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    case 'discount':
      return sorted.sort((a, b) => b.discountPercent - a.discountPercent)
    default:
      return sorted
  }
}
