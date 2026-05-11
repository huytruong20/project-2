import { useState } from 'react'
import { Search, Package, CheckCircle, Truck, MapPin } from 'lucide-react'
import Breadcrumb from '../components/ui/Breadcrumb'
import { useOrderStore } from '../store/useOrderStore'
import { formatCurrency } from '../utils/formatCurrency'

const statusSteps = [
  { key: 'pending', label: 'Chờ xác nhận', icon: Package },
  { key: 'confirmed', label: 'Đã xác nhận', icon: CheckCircle },
  { key: 'shipping', label: 'Đang giao', icon: Truck },
  { key: 'delivered', label: 'Đã giao', icon: MapPin },
]

export default function OrderTrackingPage() {
  const [trackingId, setTrackingId] = useState('')
  const [searchedOrder, setSearchedOrder] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const getOrder = useOrderStore((s) => s.getOrder)

  const handleSearch = (e) => {
    e.preventDefault()
    if (!trackingId.trim()) return
    const order = getOrder(trackingId.trim())
    if (order) {
      setSearchedOrder(order)
      setNotFound(false)
    } else {
      setSearchedOrder(null)
      setNotFound(true)
    }
  }

  const getStatusIndex = (status) => statusSteps.findIndex((s) => s.key === status)

  return (
    <div className="max-w-3xl mx-auto px-4 pb-12">
      <Breadcrumb items={[{ label: 'Trang chủ', path: '/' }, { label: 'Theo dõi đơn hàng' }]} />

      <h1 className="text-2xl font-bold text-gray-800 mb-6">Theo dõi đơn hàng</h1>

      <form onSubmit={handleSearch} className="flex gap-3 mb-8">
        <input
          type="text"
          value={trackingId}
          onChange={(e) => setTrackingId(e.target.value)}
          placeholder="Nhập mã đơn hàng (VD: ORD-20260511-XXXX)"
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-navy"
        />
        <button type="submit" className="px-6 py-3 bg-navy text-white rounded-lg font-semibold hover:bg-navy-light transition-colors cursor-pointer flex items-center gap-2">
          <Search size={18} /> Tra cứu
        </button>
      </form>

      {notFound && (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <Package size={48} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">Không tìm thấy đơn hàng</p>
          <p className="text-sm text-gray-400 mt-1">Vui lòng kiểm tra lại mã đơn hàng</p>
        </div>
      )}

      {searchedOrder && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">Đơn hàng: {searchedOrder.id}</h2>
            <span className="text-sm text-gray-500">
              {new Date(searchedOrder.createdAt).toLocaleDateString('vi-VN')}
            </span>
          </div>

          {/* Status timeline */}
          <div className="flex items-center justify-between mb-8 relative">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 z-0" />
            {statusSteps.map((step, i) => {
              const active = i <= getStatusIndex(searchedOrder.status)
              const Icon = step.icon
              return (
                <div key={step.key} className="flex flex-col items-center relative z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    active ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'
                  }`}>
                    <Icon size={20} />
                  </div>
                  <span className={`text-xs mt-2 font-medium ${active ? 'text-green-600' : 'text-gray-400'}`}>
                    {step.label}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Order details */}
          <div className="space-y-3 text-sm border-t border-gray-200 pt-4">
            <div className="flex justify-between">
              <span className="text-gray-500">Người nhận</span>
              <span className="font-medium">{searchedOrder.shippingInfo.fullName} - {searchedOrder.shippingInfo.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Số sản phẩm</span>
              <span className="font-medium">{searchedOrder.items.length}</span>
            </div>
            <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-100">
              <span>Tổng cộng</span>
              <span className="text-sale-red">{formatCurrency(searchedOrder.total)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
