export default function FilterCheckbox({ label, checked, onChange, count }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 rounded border-gray-300 text-navy accent-navy cursor-pointer"
      />
      <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors flex-1">
        {label}
      </span>
      {count !== undefined && (
        <span className="text-xs text-gray-400">({count})</span>
      )}
    </label>
  )
}
