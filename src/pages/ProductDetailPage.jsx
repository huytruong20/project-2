import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, CreditCard, Heart, Truck, RotateCcw, Shield } from 'lucide-react'
import Breadcrumb from '../components/ui/Breadcrumb'
import ProductImage from '../components/product/ProductImage'
import ProductGrid from '../components/product/ProductGrid'
import { getProductBySlug, getRelatedProducts } from '../data/products'
import { formatCurrency } from '../utils/formatCurrency'
import { useCartStore } from '../store/useCartStore'
import { useWishlistStore } from '../store/useWishlistStore'
import { useUIStore } from '../store/useUIStore'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  const [selectedSize, setSelectedSize] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [sizeError, setSizeError] = useState(false)

  const addItem = useCartStore((s) => s.addItem)
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist)
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(product?.id))
  const { showToast, openCartDrawer } = useUIStore()

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Không tìm thấy sản phẩm</h1>
        <Link to="/collections/san-pham-flash-sale" className="text-navy hover:underline">← Quay lại cửa hàng</Link>
      </div>
    )
  }

  const relatedProducts = getRelatedProducts(product)

  const handleAddToCart = () => {
    if (product.sizes?.length > 0 && !selectedSize) {
      setSizeError(true)
      return
    }
    addItem(product, selectedSize, quantity)
    showToast('Đã thêm vào giỏ hàng!', 'success')
    setTimeout(() => openCartDrawer(), 300)
  }

  const handleBuyNow = () => {
    if (product.sizes?.length > 0 && !selectedSize) {
      setSizeError(true)
      return
    }
    addItem(product, selectedSize, quantity)
    window.location.href = '/checkout'
  }

  const tabs = [
    { id: 'description', label: 'Mô tả' },
    { id: 'specs', label: 'Thông tin' },
    { id: 'reviews', label: 'Đánh giá' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 pb-12">
      <Breadcrumb
        items={[
          { label: 'Trang chủ', path: '/' },
          { label: 'Flash Sale', path: '/collections/san-pham-flash-sale' },
          { label: product.name },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-xl overflow-hidden border border-gray-200 dark:border-dark-border">
            <ProductImage
              src={product.images.main}
              hoverSrc={product.images.hover}
              alt={product.name}
              className="w-full h-full"
            />
          </div>
          <div className="flex gap-2">
            {[product.images.main, product.images.hover].filter(Boolean).map((img, i) => (
              <div key={i} className="w-20 h-20 rounded-lg overflow-hidden border border-gray-200 dark:border-dark-border cursor-pointer hover:border-primary transition-colors">
                <ProductImage src={img} alt={`${product.name} ${i}`} className="w-full h-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{product.brand}</span>
          <h1 className="text-2xl font-bold text-gray-800 mt-1">{product.name}</h1>

          <div className="flex items-center gap-3 mt-4">
            <span className="text-3xl font-bold text-sale-red">{formatCurrency(product.price)}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatCurrency(product.originalPrice)}</span>
                <span className="bg-sale-red text-white text-sm font-bold px-2.5 py-1 rounded">-{product.discountPercent}%</span>
              </>
            )}
          </div>

          {/* Promo */}
          {product.promotion && (
            <div className="mt-4 bg-orange-50 border border-orange-200 rounded-lg p-3">
              <span className="text-sm font-semibold text-sale-orange">{product.promotion.badge}: </span>
              <span className="text-sm text-gray-600">{product.promotion.text}</span>
            </div>
          )}

          {/* Sizes */}
          {product.sizes?.length > 0 && (
            <div className="mt-6">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Kích cỡ {selectedSize && <span className="font-normal text-gray-500">— {selectedSize}</span>}
                {sizeError && <span className="text-sale-red font-normal ml-2">Vui lòng chọn size</span>}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false) }}
                    className={`w-12 h-12 rounded-lg border text-sm font-medium transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'bg-navy text-white border-navy shadow-md'
                        : 'bg-white text-gray-600 border-gray-300 hover:border-navy'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mt-6">
            <p className="text-sm font-semibold text-gray-700 mb-2">Số lượng</p>
            <div className="flex items-center border border-gray-300 rounded-lg w-fit">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-11 h-11 flex items-center justify-center hover:bg-gray-100 cursor-pointer">
                <Minus size={16} />
              </button>
              <span className="w-14 text-center font-medium text-lg">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="w-11 h-11 flex items-center justify-center hover:bg-gray-100 cursor-pointer">
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button onClick={handleAddToCart} className="flex-1 py-3.5 bg-navy text-white font-semibold rounded-lg hover:bg-navy-light transition-colors flex items-center justify-center gap-2 cursor-pointer">
              <ShoppingBag size={20} /> THÊM VÀO GIỎ HÀNG
            </button>
            <button onClick={handleBuyNow} className="flex-1 py-3.5 bg-sale-red text-white font-semibold rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 cursor-pointer">
              <CreditCard size={20} /> MUA NGAY
            </button>
            <button
              onClick={() => { toggleWishlist(product.id); showToast(isWishlisted ? 'Đã bỏ yêu thích' : 'Đã thêm yêu thích', 'success') }}
              className={`w-12 h-12 rounded-lg border flex items-center justify-center cursor-pointer transition-colors shrink-0 ${
                isWishlisted ? 'bg-red-50 border-sale-red text-sale-red' : 'border-gray-300 text-gray-400 hover:border-sale-red hover:text-sale-red'
              }`}
            >
              <Heart size={20} className={isWishlisted ? 'fill-current' : ''} />
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { icon: Truck, text: 'Giao hàng toàn quốc' },
              { icon: RotateCcw, text: 'Đổi trả 30 ngày' },
              { icon: Shield, text: 'Bảo hành chính hãng' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex flex-col items-center text-center p-2 bg-gray-50 rounded-lg">
                <Icon size={20} className="text-navy mb-1" />
                <span className="text-[11px] text-gray-600">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === tab.id ? 'text-navy border-b-2 border-navy' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-12">
        {activeTab === 'description' && (
          <div className="prose prose-sm max-w-none">
            <p className="text-gray-600">{product.description}</p>
            {product.features?.length > 0 && (
              <ul className="mt-4 space-y-2">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                    <span className="w-1.5 h-1.5 bg-navy rounded-full shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {activeTab === 'specs' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              ['Thương hiệu', product.brand],
              ['Chất liệu', product.material],
              ['Giới tính', product.gender === 'male' ? 'Nam' : product.gender === 'female' ? 'Nữ' : 'Unisex'],
              ['Tình trạng', product.inStock ? 'Còn hàng' : 'Hết hàng'],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-500 w-32">{label}</span>
                <span className="text-sm font-medium text-gray-800">{value}</span>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'reviews' && (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">Chưa có đánh giá nào cho sản phẩm này.</p>
          </div>
        )}
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-4">Sản phẩm liên quan</h2>
          <ProductGrid products={relatedProducts} />
        </div>
      )}
    </div>
  )
}
