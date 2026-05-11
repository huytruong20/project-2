import { Link } from 'react-router-dom'
import { Heart, Eye, ShoppingBag, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import ProductImage from './ProductImage'
import { formatCurrency } from '../../utils/formatCurrency'
import { useWishlistStore } from '../../store/useWishlistStore'
import { useUIStore } from '../../store/useUIStore'

export default function ProductCard({ product }) {
  const [showPromo, setShowPromo] = useState(false)
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist)
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(product.id))
  const openQuickView = useUIStore((s) => s.openQuickView)

  return (
    <div className="group bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-dark-border overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <Link to={`/products/${product.slug}`}>
          <ProductImage
            src={product.images.main}
            hoverSrc={product.images.hover}
            alt={product.name}
            category={product.category}
            className="w-full h-full"
          />
        </Link>

        {product.discountPercent > 0 && (
          <div className="absolute top-2 left-2 bg-sale-red text-white text-xs font-bold px-2.5 py-1 rounded-lg">
            -{product.discountPercent}%
          </div>
        )}

        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-2 right-2 w-9 h-9 bg-white/90 dark:bg-dark-card/90 rounded-full flex items-center justify-center shadow-sm hover:bg-white dark:hover:bg-dark-card transition-colors cursor-pointer hover:scale-110"
        >
          <Heart
            size={16}
            className={isWishlisted ? 'fill-sale-red text-sale-red' : 'text-gray-400'}
          />
        </button>

        <button
          onClick={() => openQuickView(product.id)}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white/95 dark:bg-dark-card/95 text-primary dark:text-primary-light px-4 py-2 rounded-full text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 flex items-center gap-1.5 shadow-lg cursor-pointer whitespace-nowrap"
        >
          <Eye size={14} />
          Xem nhanh
        </button>
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1">
        <span className="text-[10px] text-primary dark:text-primary-light font-semibold uppercase tracking-wider">{product.brand}</span>
        <Link to={`/products/${product.slug}`} className="no-underline">
          <h3 className="text-sm font-medium text-gray-800 dark:text-gray-200 mt-1 line-clamp-2 hover:text-primary dark:hover:text-primary-light transition-colors leading-snug min-h-[2.5rem]">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-sale-red font-bold text-base">{formatCurrency(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="text-gray-400 text-xs line-through">{formatCurrency(product.originalPrice)}</span>
          )}
        </div>

        {product.promotion && (
          <div className="mt-2">
            <button
              onClick={() => setShowPromo(!showPromo)}
              className="flex items-center gap-1 text-[11px] font-semibold text-sale-orange bg-orange-50 dark:bg-orange-500/10 px-2 py-1 rounded cursor-pointer border-none"
            >
              {product.promotion.badge}
              <ChevronDown size={12} className={`transition-transform ${showPromo ? 'rotate-180' : ''}`} />
            </button>
            {showPromo && (
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 bg-gray-50 dark:bg-dark-border px-2 py-1.5 rounded animate-fade-in">
                {product.promotion.text}
              </p>
            )}
          </div>
        )}

        <button
          onClick={() => openQuickView(product.id)}
          className="mt-auto pt-3 w-full bg-gradient-to-r from-primary to-primary-dark text-white text-xs font-semibold py-2.5 rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <ShoppingBag size={14} />
          Thêm vào giỏ
        </button>
      </div>
    </div>
  )
}
