import { useMemo, useState } from 'react'
import { Zap, SlidersHorizontal, X } from 'lucide-react'
import Breadcrumb from '../components/ui/Breadcrumb'
import ProductGrid from '../components/product/ProductGrid'
import FilterSidebar from '../components/filter/FilterSidebar'
import SortDropdown from '../components/filter/SortDropdown'
import Pagination from '../components/ui/Pagination'
import { products } from '../data/products'
import { useFilterStore } from '../store/useFilterStore'
import { filterProducts, sortProducts } from '../utils/filterProducts'
import { PRODUCTS_PER_PAGE, PROMO_MESSAGES } from '../config/constants'

export default function FlashSalePage() {
  const { sortBy, filters } = useFilterStore()
  const [currentPage, setCurrentPage] = useState(1)
  const [showMobileFilter, setShowMobileFilter] = useState(false)

  const flashSaleProducts = useMemo(() => {
    return products.filter((p) => p.tags?.includes('flash-sale'))
  }, [])

  const filtered = useMemo(() => {
    return filterProducts(flashSaleProducts, filters)
  }, [flashSaleProducts, filters])

  const sorted = useMemo(() => {
    return sortProducts(filtered, sortBy)
  }, [filtered, sortBy])

  const totalPages = Math.ceil(sorted.length / PRODUCTS_PER_PAGE)
  const paginatedProducts = sorted.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  )

  const handlePageChange = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="max-w-7xl mx-auto px-4">
      <Breadcrumb
        items={[
          { label: 'Trang chủ', path: '/' },
          { label: 'Sản phẩm Flash Sale' },
        ]}
      />

      {/* Banner */}
      <div className="bg-gradient-to-r from-navy to-navy-light rounded-xl p-6 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <Zap size={28} className="text-sale-orange" />
          <h1 className="text-2xl sm:text-3xl font-bold text-white">FLASH SALE</h1>
          <Zap size={28} className="text-sale-orange" />
        </div>
        <div className="flex flex-wrap gap-3">
          {PROMO_MESSAGES.map((msg, i) => (
            <div key={i} className="bg-white/10 text-white text-xs sm:text-sm px-3 py-1.5 rounded-full">
              {msg}
            </div>
          ))}
        </div>
      </div>

      {/* Gift banner */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-6 text-center">
        <span className="text-sm text-sale-orange font-semibold">
          🎁 Tặng ngay phụ kiện thể thao chính hãng cho đơn hàng từ 1.499.000₫
        </span>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          Hiển thị {paginatedProducts.length} / {sorted.length} sản phẩm
        </p>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <SortDropdown />
          </div>
          <button
            onClick={() => setShowMobileFilter(true)}
            className="lg:hidden flex items-center gap-1.5 px-3 py-2 border border-gray-300 rounded-md text-sm cursor-pointer hover:bg-gray-50"
          >
            <SlidersHorizontal size={16} />
            Bộ lọc
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="hidden lg:block w-64 shrink-0">
          <FilterSidebar />
        </div>

        {/* Products */}
        <div className="flex-1">
          <ProductGrid products={paginatedProducts} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-[100] lg:hidden animate-fade-in" onClick={() => setShowMobileFilter(false)}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute right-0 top-0 h-full w-80 max-w-full bg-white overflow-y-auto animate-slide-in-right" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-semibold">Bộ lọc</h3>
              <button onClick={() => setShowMobileFilter(false)} className="p-1 cursor-pointer">
                <X size={20} />
              </button>
            </div>
            <div className="p-4">
              <div className="mb-4 sm:hidden">
                <SortDropdown />
              </div>
              <FilterSidebar />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
