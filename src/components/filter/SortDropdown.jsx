import { SORT_OPTIONS } from '../../config/constants'
import { useFilterStore } from '../../store/useFilterStore'

export default function SortDropdown() {
  const { sortBy, setSortBy } = useFilterStore()

  return (
    <div className="flex items-center gap-2">
      <label className="text-sm text-gray-600 whitespace-nowrap">Sắp xếp:</label>
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white outline-none focus:border-navy cursor-pointer"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.id} value={option.id}>{option.name}</option>
        ))}
      </select>
    </div>
  )
}
