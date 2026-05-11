import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import Breadcrumb from '../components/ui/Breadcrumb'
import ProductGrid from '../components/product/ProductGrid'
import FilterSidebar from '../components/filter/FilterSidebar'
import SortDropdown from '../components/filter/SortDropdown'
import Pagination from '../components/ui/Pagination'
import { products } from '../data/products'
import { useFilterStore } from '../store/useFilterStore'
import { filterProducts, sortProducts } from '../utils/filterProducts'
import { PRODUCTS_PER_PAGE } from '../config/constants'

const categoryTitles = {
  'san-pham-flash-sale': 'Flash Sale',
  'hang-moi': 'Hàng Mới',
  nam: 'Nam',
  nu: 'Nữ',
  nike: 'Nike',
  adidas: 'Adidas',
  puma: 'Puma',
  asics: 'Asics',
  'new-balance': 'New Balance',
  'giay-the-thao': 'Giày Thể Thao',
  'giay-chay-bo': 'Giày Chạy Bộ',
  'giay-tap-luyen': 'Giày Tập Luyện',
  'giay-bong-ro': 'Giày Bóng Rổ',
  'giay-thoi-trang': 'Giày Thời Trang',
  'dep-sandal': 'Dép & Sandal',
  'quan-ao': 'Quần Áo Thể Thao',
  'ao-the-thao-nam': 'Áo Thể Thao Nam',
  'ao-the-thao-nu': 'Áo Thể Thao Nữ',
  'quan-the-thao-nam': 'Quần Thể Thao Nam',
  'quan-the-thao-nu': 'Quần Thể Thao Nữ',
  'bo-the-thao': 'Bộ Thể Thao',
  'vo-the-thao': 'Vớ Thể Thao',
  'phu-kien': 'Phụ Kiện',
  'kinh-the-thao': 'Kính Thể Thao',
  'tai-nghe': 'Tai Nghe',
  'balo-tui': 'Balo & Túi',
  'non-mu': 'Nón & Mũ',
  'thuong-hieu': 'Thương Hiệu',
}

const shoeCategories = ['running', 'training', 'basketball', 'casual', 'sandals']

export default function CategoryPage() {
  const { categorySlug } = useParams()
  const { sortBy, filters } = useFilterStore()
  const [currentPage, setCurrentPage] = useState(1)

  const title = categoryTitles[categorySlug] || categorySlug

  const categoryProducts = useMemo(() => {
    return products.filter((p) => {
      if (categorySlug === 'hang-moi') return p.tags?.includes('new')
      if (['nike', 'adidas', 'puma', 'asics'].includes(categorySlug))
        return p.brand.toLowerCase() === categorySlug
      if (categorySlug === 'new-balance') return p.brand === 'New Balance'
      if (categorySlug === 'nam') return p.gender === 'male'
      if (categorySlug === 'nu') return p.gender === 'female'

      // Giày thể thao
      if (categorySlug === 'giay-the-thao') return shoeCategories.includes(p.category)
      if (categorySlug === 'giay-chay-bo') return p.category === 'running'
      if (categorySlug === 'giay-tap-luyen') return p.category === 'training'
      if (categorySlug === 'giay-bong-ro') return p.category === 'basketball'
      if (categorySlug === 'giay-thoi-trang') return p.category === 'casual'
      if (categorySlug === 'dep-sandal') return p.category === 'sandals'

      // Quần áo
      if (categorySlug === 'quan-ao') return p.category === 'clothing'
      if (categorySlug === 'ao-the-thao-nam') return p.category === 'clothing' && p.gender === 'male' && p.name.toLowerCase().includes('áo')
      if (categorySlug === 'ao-the-thao-nu') return p.category === 'clothing' && p.gender === 'female' && p.name.toLowerCase().includes('áo')
      if (categorySlug === 'quan-the-thao-nam') return p.category === 'clothing' && p.gender === 'male' && p.name.toLowerCase().includes('quần')
      if (categorySlug === 'quan-the-thao-nu') return p.category === 'clothing' && p.gender === 'female' && p.name.toLowerCase().includes('quần')
      if (categorySlug === 'bo-the-thao') return p.category === 'clothing' && p.name.toLowerCase().includes('bộ')

      // Vớ
      if (categorySlug === 'vo-the-thao') return p.category === 'socks'

      // Phụ kiện
      if (categorySlug === 'phu-kien') return p.category === 'accessories'
      if (categorySlug === 'kinh-the-thao')
        return p.category === 'accessories' && p.name.toLowerCase().includes('kính')
      if (categorySlug === 'tai-nghe')
        return p.category === 'accessories' && p.name.toLowerCase().includes('tai nghe')
      if (categorySlug === 'balo-tui')
        return p.category === 'accessories' && (p.name.toLowerCase().includes('balo') || p.name.toLowerCase().includes('túi'))

      // Thương hiệu (show all)
      if (categorySlug === 'thuong-hieu') return true

      return true
    })
  }, [categorySlug])

  const filtered = useMemo(() => filterProducts(categoryProducts, filters), [categoryProducts, filters])
  const sorted = useMemo(() => sortProducts(filtered, sortBy), [filtered, sortBy])
  const totalPages = Math.ceil(sorted.length / PRODUCTS_PER_PAGE)
  const paginatedProducts = sorted.slice((currentPage - 1) * PRODUCTS_PER_PAGE, currentPage * PRODUCTS_PER_PAGE)

  return (
    <div className="max-w-7xl mx-auto px-4 pb-12">
      <Breadcrumb items={[{ label: 'Trang chủ', path: '/' }, { label: title }]} />
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{title}</h1>

      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">{sorted.length} sản phẩm</p>
        <SortDropdown />
      </div>

      <div className="flex gap-6">
        <div className="hidden lg:block w-64 shrink-0">
          <FilterSidebar />
        </div>
        <div className="flex-1">
          <ProductGrid products={paginatedProducts} />
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </div>
      </div>
    </div>
  )
}
