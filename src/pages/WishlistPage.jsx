import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import Breadcrumb from '../components/ui/Breadcrumb'
import ProductGrid from '../components/product/ProductGrid'
import { useWishlistStore } from '../store/useWishlistStore'
import { products } from '../data/products'

export default function WishlistPage() {
  const wishlistIds = useWishlistStore((s) => s.items)
  const wishlisted = products.filter((p) => wishlistIds.includes(p.id))

  return (
    <div className="max-w-7xl mx-auto px-4 pb-12">
      <Breadcrumb items={[{ label: 'Trang chủ', path: '/' }, { label: 'Yêu thích' }]} />
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Sản phẩm yêu thích ({wishlisted.length})</h1>

      {wishlisted.length === 0 ? (
        <div className="text-center py-20">
          <Heart size={64} className="text-gray-200 mx-auto mb-4" />
          <p className="text-gray-500 font-medium mb-2">Chưa có sản phẩm yêu thích</p>
          <Link to="/collections/san-pham-flash-sale" className="text-navy hover:underline text-sm">
            Khám phá sản phẩm →
          </Link>
        </div>
      ) : (
        <ProductGrid products={wishlisted} />
      )}
    </div>
  )
}
