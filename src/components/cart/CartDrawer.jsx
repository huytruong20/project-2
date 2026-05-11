import { useNavigate } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import Drawer from '../ui/Drawer'
import CartItem from './CartItem'
import { useCartStore } from '../../store/useCartStore'
import { useUIStore } from '../../store/useUIStore'
import { formatCurrency } from '../../utils/formatCurrency'
import { useState } from 'react'
import { validatePromoCode } from '../../data/promoCodes'

export default function CartDrawer() {
  const { items, subtotal, shippingCost, grandTotal, promoCode, promoDiscount, applyPromoCode, removePromoCode } = useCartStore()
  const { isCartDrawerOpen, closeCartDrawer } = useUIStore()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [promoError, setPromoError] = useState('')

  const handleApplyPromo = () => {
    if (!code.trim()) return
    const result = validatePromoCode(code, subtotal())
    if (result.valid) {
      applyPromoCode(code.toUpperCase(), result.discount)
      setPromoError('')
      setCode('')
    } else {
      setPromoError(result.error)
    }
  }

  const handleCheckout = () => {
    closeCartDrawer()
    navigate('/checkout')
  }

  return (
    <Drawer isOpen={isCartDrawerOpen} onClose={closeCartDrawer} title={`Giỏ hàng (${items.length})`}>
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full py-20 px-4">
          <ShoppingBag size={64} className="text-gray-200 mb-4" />
          <p className="text-gray-500 font-medium mb-2">Giỏ hàng của bạn đang trống</p>
          <button
            onClick={closeCartDrawer}
            className="mt-4 px-6 py-2 bg-navy text-white rounded-md text-sm font-semibold hover:bg-navy-light transition-colors cursor-pointer"
          >
            Tiếp tục mua sắm
          </button>
        </div>
      ) : (
        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto">
            {items.map((item) => (
              <CartItem key={`${item.productId}-${item.size}`} item={item} />
            ))}
          </div>

          <div className="border-t border-gray-200 p-4 space-y-3 shrink-0">
            {/* Promo code */}
            <div>
              {promoCode ? (
                <div className="flex items-center justify-between bg-green-50 px-3 py-2 rounded-md">
                  <span className="text-sm text-green-700 font-medium">Mã: {promoCode} (-{formatCurrency(promoDiscount)})</span>
                  <button onClick={removePromoCode} className="text-xs text-red-500 hover:underline cursor-pointer">Xóa</button>
                </div>
              ) : (
                <div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={code}
                      onChange={(e) => { setCode(e.target.value); setPromoError('') }}
                      placeholder="Nhập mã giảm giá"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-navy"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="px-4 py-2 bg-navy text-white text-sm rounded-md hover:bg-navy-light transition-colors cursor-pointer"
                    >
                      Áp dụng
                    </button>
                  </div>
                  {promoError && <p className="text-xs text-sale-red mt-1">{promoError}</p>}
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Tạm tính</span>
                <span>{formatCurrency(subtotal())}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Giảm giá</span>
                  <span>-{formatCurrency(promoDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Phí vận chuyển</span>
                <span>{shippingCost() === 0 ? 'Miễn phí' : formatCurrency(shippingCost())}</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-200">
                <span>Tổng cộng</span>
                <span className="text-sale-red">{formatCurrency(grandTotal())}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-3 bg-sale-red text-white font-semibold rounded-md hover:bg-red-700 transition-colors cursor-pointer"
            >
              Thanh toán
            </button>
            <button
              onClick={closeCartDrawer}
              className="w-full py-2 text-sm text-gray-500 hover:text-navy transition-colors cursor-pointer"
            >
              Tiếp tục mua sắm
            </button>
          </div>
        </div>
      )}
    </Drawer>
  )
}
