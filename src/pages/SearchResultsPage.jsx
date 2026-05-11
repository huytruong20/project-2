import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Breadcrumb from '../components/ui/Breadcrumb'
import ProductGrid from '../components/product/ProductGrid'
import { products } from '../data/products'

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return products.filter((p) => {
      const searchable = `${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase()
      return searchable.includes(q)
    })
  }, [query])

  return (
    <div className="max-w-7xl mx-auto px-4 pb-12">
      <Breadcrumb items={[{ label: 'Trang chủ', path: '/' }, { label: `Tìm kiếm: "${query}"` }]} />
      <h1 className="text-xl font-bold text-gray-800 mb-2">
        Kết quả tìm kiếm cho "{query}"
      </h1>
      <p className="text-sm text-gray-500 mb-6">{results.length} sản phẩm</p>
      <ProductGrid products={results} />
    </div>
  )
}
