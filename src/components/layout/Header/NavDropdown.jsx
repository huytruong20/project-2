import { Link } from 'react-router-dom'

export default function NavDropdown({ items, onClose }) {
  if (!items?.length) return null

  return (
    <div
      className="absolute top-full left-0 bg-white dark:bg-dark-card shadow-xl rounded-b-xl border-t-2 border-primary min-w-[220px] py-2 z-50 animate-fade-in"
      onMouseLeave={onClose}
    >
      {items.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          onClick={onClose}
          className="block px-5 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary/10 hover:text-primary dark:hover:text-primary-light transition-colors no-underline"
        >
          {item.label}
        </Link>
      ))}
    </div>
  )
}
