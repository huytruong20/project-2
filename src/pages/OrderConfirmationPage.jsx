import { useParams, Link } from 'react-router-dom'
import { CheckCircle, Package, ArrowRight } from 'lucide-react'
import { useOrderStore } from '../store/useOrderStore'
import { formatCurrency } from '../utils/formatCurrency'

export default function OrderConfirmationPage() {
  const { orderId } = useParams()
  const order = useOrderStore((s) => s.getOrder(orderId))

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Không tìm thấy đơn hàng</h1>
        <Link to="/" className="text-navy hover:underline">← Về trang chủ</Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Đặt hàng thành công!</h1>
        <p className="text-gray-500">Cảm ơn bạn đã mua sắm tại HuyTruongStore</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Package size={20} className="text-navy" />
          <h2 className="text-lg font-bold">Mã đơn hàng: {order.id}</h2>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500">Người nhận</span>
            <span className="font-medium">{order.shippingInfo.fullName}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500">Số điện thoại</span>
            <span className="font-medium">{order.shippingInfo.phone}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500">Địa chỉ</span>
            <span className="font-medium text-right max-w-[60%]">
              {order.shippingInfo.address}, {order.shippingInfo.ward}, {order.shippingInfo.district}, {order.shippingInfo.province}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500">Thanh toán</span>
            <span className="font-medium">
              {order.paymentMethod === 'cod' ? 'COD' : order.paymentMethod === 'bank' ? 'Chuyển khoản' : 'Ví điện tử'}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500">Số sản phẩm</span>
            <span className="font-medium">{order.items.length}</span>
          </div>
          {order.promoDiscount > 0 && (
            <div className="flex justify-between py-2 border-b border-gray-100 text-green-600">
              <span>Giảm giá</span>
              <span>-{formatCurrency(order.promoDiscount)}</span>
            </div>
          )}
          <div className="flex justify-between py-2 font-bold text-lg">
            <span>Tổng cộng</span>
            <span className="text-sale-red">{formatCurrency(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/order-tracking" className="flex-1 py-3 bg-navy text-white font-semibold rounded-lg hover:bg-navy-light transition-colors flex items-center justify-center gap-2 no-underline">
          <Package size={18} /> Theo dõi đơn hàng
        </Link>
        <Link to="/collections/san-pham-flash-sale" className="flex-1 py-3 border border-navy text-navy font-semibold rounded-lg hover:bg-navy hover:text-white transition-colors flex items-center justify-center gap-2 no-underline">
          Tiếp tục mua sắm <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  )
}
