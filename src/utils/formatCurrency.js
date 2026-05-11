export function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN').format(amount) + '₫'
}

export function calculateDiscount(originalPrice, salePrice) {
  if (!originalPrice || originalPrice <= salePrice) return 0
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100)
}
