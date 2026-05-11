export default function Badge({ children, variant = 'red', className = '' }) {
  const variants = {
    red: 'bg-sale-red text-white',
    orange: 'bg-sale-orange text-white',
    navy: 'bg-navy text-white',
    gray: 'bg-gray-200 text-gray-700',
    green: 'bg-green-500 text-white',
  }
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-bold rounded ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
