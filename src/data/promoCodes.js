export const promoCodes = [
  {
    code: 'SNEAKER80K',
    description: 'Giảm 80K cho đơn từ 950K',
    type: 'fixed',
    value: 80000,
    minOrderValue: 950000,
    active: true,
  },
  {
    code: 'SPORT100K',
    description: 'Giảm 100K cho đơn từ 1.200K',
    type: 'fixed',
    value: 100000,
    minOrderValue: 1200000,
    active: true,
  },
  {
    code: 'NEWMEMBER',
    description: 'Giảm 10% cho khách hàng mới',
    type: 'percentage',
    value: 10,
    minOrderValue: 500000,
    maxDiscount: 200000,
    active: true,
  },
  {
    code: 'FREESHIP',
    description: 'Miễn phí vận chuyển',
    type: 'freeship',
    value: 0,
    minOrderValue: 0,
    active: true,
  },
]

export function validatePromoCode(code, subtotal) {
  const promo = promoCodes.find((p) => p.code === code.toUpperCase() && p.active)
  if (!promo) return { valid: false, error: 'Mã giảm giá không hợp lệ' }
  if (subtotal < promo.minOrderValue) {
    return { valid: false, error: `Đơn hàng tối thiểu ${new Intl.NumberFormat('vi-VN').format(promo.minOrderValue)}₫` }
  }

  let discount = 0
  if (promo.type === 'fixed') {
    discount = promo.value
  } else if (promo.type === 'percentage') {
    discount = Math.round(subtotal * promo.value / 100)
    if (promo.maxDiscount) discount = Math.min(discount, promo.maxDiscount)
  }

  return { valid: true, discount, promo }
}
