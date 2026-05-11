import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CreditCard, Truck, Wallet, CheckCircle } from 'lucide-react'
import Breadcrumb from '../components/ui/Breadcrumb'
import { useCartStore } from '../store/useCartStore'
import { useOrderStore } from '../store/useOrderStore'
import { formatCurrency } from '../utils/formatCurrency'
import { validateShippingForm, generateOrderId } from '../utils/validateForm'
import ProductImage from '../components/product/ProductImage'

const paymentMethods = [
  { id: 'cod', label: 'Thanh toán khi nhận hàng (COD)', icon: Truck },
  { id: 'bank', label: 'Chuyển khoản ngân hàng', icon: CreditCard },
  { id: 'ewallet', label: 'Ví điện tử (MoMo, ZaloPay)', icon: Wallet },
]

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, subtotal, shippingCost, grandTotal, promoCode, promoDiscount, clearCart } = useCartStore()
  const createOrder = useOrderStore((s) => s.createOrder)

  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', province: '', district: '', ward: '', address: '', notes: '',
  })
  const [payment, setPayment] = useState('cod')
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState(1)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleSubmit = () => {
    if (step === 1) {
      const { isValid, errors: formErrors } = validateShippingForm(form)
      if (!isValid) {
        setErrors(formErrors)
        return
      }
      setStep(2)
      return
    }

    const orderId = generateOrderId()
    createOrder({
      id: orderId,
      items: [...items],
      shippingInfo: { ...form },
      paymentMethod: payment,
      promoCode,
      subtotal: subtotal(),
      promoDiscount,
      shippingCost: shippingCost(),
      total: grandTotal(),
    })
    clearCart()
    navigate(`/order-confirmation/${orderId}`)
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Giỏ hàng trống</h1>
        <button onClick={() => navigate('/collections/san-pham-flash-sale')} className="text-navy hover:underline cursor-pointer">
          ← Tiếp tục mua sắm
        </button>
      </div>
    )
  }

  const inputClass = (field) =>
    `w-full px-3 py-2.5 border rounded-lg text-sm outline-none transition-colors ${
      errors[field] ? 'border-sale-red focus:border-sale-red' : 'border-gray-300 focus:border-navy'
    }`

  return (
    <div className="max-w-7xl mx-auto px-4 pb-12">
      <Breadcrumb items={[{ label: 'Trang chủ', path: '/' }, { label: 'Giỏ hàng', path: '/cart' }, { label: 'Thanh toán' }]} />

      {/* Steps */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {[
          { num: 1, label: 'Thông tin' },
          { num: 2, label: 'Thanh toán' },
        ].map((s) => (
          <div key={s.num} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step >= s.num ? 'bg-navy text-white' : 'bg-gray-200 text-gray-500'
            }`}>{s.num}</div>
            <span className={`text-sm font-medium ${step >= s.num ? 'text-navy' : 'text-gray-400'}`}>{s.label}</span>
            {s.num < 2 && <div className="w-12 h-0.5 bg-gray-200 mx-2" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          {step === 1 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold mb-4">Thông tin giao hàng</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Họ tên *</label>
                  <input value={form.fullName} onChange={handleChange('fullName')} className={inputClass('fullName')} placeholder="Nguyễn Văn A" />
                  {errors.fullName && <p className="text-xs text-sale-red mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input type="email" value={form.email} onChange={handleChange('email')} className={inputClass('email')} placeholder="email@example.com" />
                  {errors.email && <p className="text-xs text-sale-red mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại *</label>
                  <input value={form.phone} onChange={handleChange('phone')} className={inputClass('phone')} placeholder="0912345678" />
                  {errors.phone && <p className="text-xs text-sale-red mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tỉnh/Thành phố *</label>
                  <input value={form.province} onChange={handleChange('province')} className={inputClass('province')} placeholder="TP. Hồ Chí Minh" />
                  {errors.province && <p className="text-xs text-sale-red mt-1">{errors.province}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quận/Huyện *</label>
                  <input value={form.district} onChange={handleChange('district')} className={inputClass('district')} placeholder="Quận 1" />
                  {errors.district && <p className="text-xs text-sale-red mt-1">{errors.district}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phường/Xã *</label>
                  <input value={form.ward} onChange={handleChange('ward')} className={inputClass('ward')} placeholder="Phường Bến Nghé" />
                  {errors.ward && <p className="text-xs text-sale-red mt-1">{errors.ward}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ cụ thể *</label>
                  <input value={form.address} onChange={handleChange('address')} className={inputClass('address')} placeholder="123 Đường ABC" />
                  {errors.address && <p className="text-xs text-sale-red mt-1">{errors.address}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ghi chú</label>
                  <textarea value={form.notes} onChange={handleChange('notes')} rows={3} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-navy" placeholder="Ghi chú cho đơn hàng (nếu có)" />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-bold mb-4">Phương thức thanh toán</h2>
                <div className="space-y-3">
                  {paymentMethods.map(({ id, label, icon: Icon }) => (
                    <label key={id} className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                      payment === id ? 'border-navy bg-blue-50' : 'border-gray-200 hover:bg-gray-50'
                    }`}>
                      <input type="radio" name="payment" value={id} checked={payment === id} onChange={() => setPayment(id)} className="accent-navy" />
                      <Icon size={20} className="text-navy" />
                      <span className="text-sm font-medium">{label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-bold mb-3">Thông tin giao hàng</h2>
                <div className="text-sm text-gray-600 space-y-1">
                  <p><span className="font-medium">Người nhận:</span> {form.fullName}</p>
                  <p><span className="font-medium">SĐT:</span> {form.phone}</p>
                  <p><span className="font-medium">Địa chỉ:</span> {form.address}, {form.ward}, {form.district}, {form.province}</p>
                </div>
                <button onClick={() => setStep(1)} className="text-xs text-navy hover:underline mt-2 cursor-pointer">Sửa thông tin</button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-20">
            <h2 className="text-lg font-bold mb-4">Đơn hàng ({items.length} sản phẩm)</h2>
            <div className="space-y-3 max-h-60 overflow-y-auto mb-4">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}`} className="flex gap-3">
                  <div className="w-14 h-14 rounded-md overflow-hidden shrink-0 relative">
                    <ProductImage src={item.image} alt={item.name} className="w-full h-full" />
                    <span className="absolute -top-1 -right-1 bg-navy text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">{item.quantity}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-800 line-clamp-1">{item.name}</p>
                    <p className="text-xs text-gray-400">{item.size ? `Size ${item.size}` : ''}</p>
                    <p className="text-sm font-semibold text-sale-red">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Tạm tính</span>
                <span>{formatCurrency(subtotal())}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Giảm giá ({promoCode})</span>
                  <span>-{formatCurrency(promoDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Phí vận chuyển</span>
                <span>{shippingCost() === 0 ? 'Miễn phí' : formatCurrency(shippingCost())}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200">
                <span>Tổng cộng</span>
                <span className="text-sale-red">{formatCurrency(grandTotal())}</span>
              </div>
            </div>
            <button onClick={handleSubmit} className="w-full mt-4 py-3.5 bg-sale-red text-white font-bold rounded-lg hover:bg-red-700 transition-colors cursor-pointer flex items-center justify-center gap-2">
              {step === 1 ? (
                'Tiếp tục →'
              ) : (
                <><CheckCircle size={20} /> ĐẶT HÀNG</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
