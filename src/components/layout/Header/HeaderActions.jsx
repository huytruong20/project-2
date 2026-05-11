import { Link } from 'react-router-dom'
import { User, Heart, ShoppingBag, Sun, Moon, Phone } from 'lucide-react'
import { useCartStore } from '../../../store/useCartStore'
import { useWishlistStore } from '../../../store/useWishlistStore'
import { useUIStore } from '../../../store/useUIStore'
import { useThemeStore } from '../../../store/useThemeStore'
import { STORE_INFO } from '../../../config/constants'

export default function HeaderActions() {
  const totalItems = useCartStore((s) => s.totalItems())
  const wishlistCount = useWishlistStore((s) => s.items.length)
  const openCartDrawer = useUIStore((s) => s.openCartDrawer)
  const { darkMode, toggleDarkMode } = useThemeStore()

  return (
    <div className="flex items-center gap-0.5">
      {/* Phone - visible on mobile */}
      <a
        href={`tel:${STORE_INFO.phoneRaw}`}
        className="sm:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
        aria-label="Gọi điện"
      >
        <Phone size={20} />
      </a>

      {/* Dark mode toggle */}
      <button
        onClick={toggleDarkMode}
        className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-light transition-colors cursor-pointer"
        aria-label="Chế độ tối"
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <Link to="/account/login" className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors relative" aria-label="Tài khoản">
        <User size={20} />
      </Link>
      <Link to="/wishlist" className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors relative" aria-label="Yêu thích">
        <Heart size={20} />
        {wishlistCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-sale-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            {wishlistCount}
          </span>
        )}
      </Link>
      <button
        onClick={openCartDrawer}
        className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors relative cursor-pointer"
        aria-label="Giỏ hàng"
      >
        <ShoppingBag size={20} />
        {totalItems > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-sale-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            {totalItems > 99 ? '99+' : totalItems}
          </span>
        )}
      </button>
    </div>
  )
}
