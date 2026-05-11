import { useNavigate } from 'react-router-dom'
import { User, Package, Heart, LogOut } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'
import { useOrderStore } from '../store/useOrderStore'
import { useWishlistStore } from '../store/useWishlistStore'
import { formatCurrency } from '../utils/formatCurrency'
import Breadcrumb from '../components/ui/Breadcrumb'

export default function AccountPage() {
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuthStore()
  const orders = useOrderStore((s) => s.orders)
  const wishlistCount = useWishlistStore((s) => s.items.length)

  if (!isAuthenticated) {
    navigate('/account/login')
    return null
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 pb-12">
      <Breadcrumb items={[{ label: 'Trang chủ', path: '/' }, { label: 'Tài khoản' }]} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center">
              <User size={24} className="text-white" />
            </div>
            <div>
              <h2 className="font-bold text-gray-800">{user?.fullName || 'Người dùng'}</h2>
              <p className="text-sm text-gray-500">{user?.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full mt-4 py-2 text-sm text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 cursor-pointer transition-colors">
            <LogOut size={16} /> Đăng xuất
          </button>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate('/order-tracking')}>
          <Package size={32} className="text-navy mb-2" />
          <span className="text-2xl font-bold text-gray-800">{orders.length}</span>
          <span className="text-sm text-gray-500">Đơn hàng</span>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate('/wishlist')}>
          <Heart size={32} className="text-sale-red mb-2" />
          <span className="text-2xl font-bold text-gray-800">{wishlistCount}</span>
          <span className="text-sm text-gray-500">Yêu thích</span>
        </div>
      </div>

      {/* Recent orders */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Đơn hàng gần đây</h2>
        {orders.length === 0 ? (
          <div className="bg-gray-50 rounded-xl p-8 text-center">
            <p className="text-gray-500">Bạn chưa có đơn hàng nào</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.slice(0, 5).map((order) => (
              <div key={order.id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-800">{order.id}</p>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('vi-VN')} • {order.items.length} sản phẩm</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sale-red">{formatCurrency(order.total)}</p>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                    order.status === 'shipping' ? 'bg-blue-100 text-blue-700' :
                    order.status === 'confirmed' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {order.status === 'pending' ? 'Chờ xác nhận' :
                     order.status === 'confirmed' ? 'Đã xác nhận' :
                     order.status === 'shipping' ? 'Đang giao' : 'Đã giao'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
