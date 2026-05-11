import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag } from 'lucide-react'
import Modal from '../ui/Modal'
import ProductImage from './ProductImage'
import { formatCurrency } from '../../utils/formatCurrency'
import { useUIStore } from '../../store/useUIStore'
import { useCartStore } from '../../store/useCartStore'
import { getProductById } from '../../data/products'

export default function QuickViewModal() {
  const { isQuickViewOpen, quickViewProductId, closeQuickView, showToast } = useUIStore()
  const { addItem } = useCartStore()
  const openCartDrawer = useUIStore((s) => s.openCartDrawer)
  const [selectedSize, setSelectedSize] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [sizeError, setSizeError] = useState(false)

  const product = quickViewProductId ? getProductById(quickViewProductId) : null

  if (!product) return null

  const handleAddToCart = () => {
    if (product.sizes?.length > 0 && !selectedSize) {
      setSizeError(true)
      return
    }
    addItem(product, selectedSize, quantity)
    showToast('Đã thêm vào giỏ hàng!', 'success')
    closeQuickView()
    setSelectedSize(null)
    setQuantity(1)
    setSizeError(false)
    setTimeout(() => openCartDrawer(), 300)
  }

  const handleClose = () => {
    closeQuickView()
    setSelectedSize(null)
    setQuantity(1)
    setSizeError(false)
  }

  return (
    <Modal isOpen={isQuickViewOpen} onClose={handleClose} title="Xem nhanh" className="w-[90vw] max-w-[800px]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Image */}
        <div className="aspect-square rounded-lg overflow-hidden">
          <ProductImage
            src={product.images.main}
            alt={product.name}
            category={product.category}
            className="w-full h-full"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{product.brand}</span>
          <h2 className="text-lg font-bold text-gray-800 mt-1">{product.name}</h2>

          <div className="flex items-center gap-3 mt-3">
            <span className="text-2xl font-bold text-sale-red">{formatCurrency(product.price)}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-base text-gray-400 line-through">{formatCurrency(product.originalPrice)}</span>
                <span className="bg-sale-red text-white text-xs font-bold px-2 py-0.5 rounded">-{product.discountPercent}%</span>
              </>
            )}
          </div>

          <p className="text-sm text-gray-500 mt-3 line-clamp-3">{product.description}</p>

          {/* Size selector */}
          {product.sizes?.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Kích cỡ: {sizeError && <span className="text-sale-red font-normal">Vui lòng chọn size</span>}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false) }}
                    className={`w-11 h-11 rounded-md border text-sm font-medium transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'bg-navy text-white border-navy'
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
          <div className="mt-4">
            <p className="text-sm font-semibold text-gray-700 mb-2">Số lượng:</p>
            <div className="flex items-center border border-gray-300 rounded-md w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 cursor-pointer"
              >
                <Minus size={16} />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 cursor-pointer"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-auto pt-4 space-y-2">
            <button
              onClick={handleAddToCart}
              className="w-full py-3 bg-navy text-white font-semibold rounded-md hover:bg-navy-light transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag size={18} />
              Thêm vào giỏ hàng
            </button>
            <Link
              to={`/products/${product.slug}`}
              onClick={handleClose}
              className="block w-full py-2 text-center text-sm text-navy hover:underline no-underline"
            >
              Xem chi tiết sản phẩm →
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  )
}
