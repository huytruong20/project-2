import { X } from 'lucide-react'
import FilterGroup from './FilterGroup'
import FilterCheckbox from './FilterCheckbox'
import { useFilterStore } from '../../store/useFilterStore'
import { CATEGORIES, BRANDS, GENDERS, PRICE_RANGES, SIZES, MATERIALS } from '../../config/constants'
import { products } from '../../data/products'

function getCount(field, value) {
  return products.filter((p) => p[field] === value).length
}

export default function FilterSidebar({ className = '' }) {
  const { filters, toggleFilter, clearFilters } = useFilterStore()

  const hasActiveFilters = Object.values(filters).some((arr) => arr.length > 0)

  return (
    <div className={`${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-gray-800">Bộ lọc</h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-xs text-sale-red hover:underline cursor-pointer flex items-center gap-1"
          >
            <X size={12} /> Xóa tất cả
          </button>
        )}
      </div>

      {/* Brands */}
      <FilterGroup title="Thương hiệu">
        {BRANDS.map((brand) => (
          <FilterCheckbox
            key={brand}
            label={brand}
            checked={filters.brands.includes(brand)}
            onChange={() => toggleFilter('brands', brand)}
            count={getCount('brand', brand)}
          />
        ))}
      </FilterGroup>

      {/* Categories */}
      <FilterGroup title="Phân loại">
        {CATEGORIES.map((cat) => (
          <FilterCheckbox
            key={cat.id}
            label={cat.name}
            checked={filters.categories.includes(cat.id)}
            onChange={() => toggleFilter('categories', cat.id)}
            count={getCount('category', cat.id)}
          />
        ))}
      </FilterGroup>

      {/* Price */}
      <FilterGroup title="Giá">
        {PRICE_RANGES.map((range) => (
          <FilterCheckbox
            key={range.id}
            label={range.name}
            checked={filters.priceRanges.some((r) => r.id === range.id)}
            onChange={() => toggleFilter('priceRanges', range)}
          />
        ))}
      </FilterGroup>

      {/* Gender */}
      <FilterGroup title="Giới tính">
        {GENDERS.map((g) => (
          <FilterCheckbox
            key={g.id}
            label={g.name}
            checked={filters.genders.includes(g.id)}
            onChange={() => toggleFilter('genders', g.id)}
            count={getCount('gender', g.id)}
          />
        ))}
      </FilterGroup>

      {/* Size */}
      <FilterGroup title="Kích cỡ">
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => toggleFilter('sizes', size)}
              className={`w-10 h-10 rounded border text-sm font-medium transition-colors cursor-pointer ${
                filters.sizes.includes(size)
                  ? 'bg-navy text-white border-navy'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-navy'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterGroup>

      {/* Material */}
      <FilterGroup title="Chất liệu" defaultOpen={false}>
        {MATERIALS.map((mat) => (
          <FilterCheckbox
            key={mat.id}
            label={mat.name}
            checked={filters.materials.includes(mat.id)}
            onChange={() => toggleFilter('materials', mat.id)}
            count={getCount('material', mat.id)}
          />
        ))}
      </FilterGroup>
    </div>
  )
}
