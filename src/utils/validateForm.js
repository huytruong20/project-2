export function validateShippingForm(data) {
  const errors = {}
  if (!data.fullName?.trim()) errors.fullName = 'Vui lòng nhập họ tên'
  if (!data.phone?.trim()) {
    errors.phone = 'Vui lòng nhập số điện thoại'
  } else if (!/^0\d{9}$/.test(data.phone.trim())) {
    errors.phone = 'Số điện thoại không hợp lệ'
  }
  if (!data.email?.trim()) {
    errors.email = 'Vui lòng nhập email'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = 'Email không hợp lệ'
  }
  if (!data.province?.trim()) errors.province = 'Vui lòng chọn tỉnh/thành phố'
  if (!data.district?.trim()) errors.district = 'Vui lòng chọn quận/huyện'
  if (!data.ward?.trim()) errors.ward = 'Vui lòng chọn phường/xã'
  if (!data.address?.trim()) errors.address = 'Vui lòng nhập địa chỉ cụ thể'
  return { isValid: Object.keys(errors).length === 0, errors }
}

export function generateOrderId() {
  const date = new Date()
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '')
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `ORD-${dateStr}-${random}`
}
