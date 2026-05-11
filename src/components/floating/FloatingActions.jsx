import { useState, useEffect } from 'react'
import { Phone, Package, ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { STORE_INFO } from '../../config/constants'

export default function FloatingActions() {
  const [showScroll, setShowScroll] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
      {showScroll && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-11 h-11 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-dark transition-all cursor-pointer animate-fade-in hover:scale-110"
          aria-label="Lên đầu trang"
        >
          <ArrowUp size={18} />
        </button>
      )}
      <Link
        to="/order-tracking"
        className="w-11 h-11 bg-sale-orange text-white rounded-full shadow-lg flex items-center justify-center hover:bg-amber-600 transition-all no-underline hover:scale-110"
        title="Kiểm tra đơn hàng"
      >
        <Package size={18} />
      </Link>
      <a
        href={`tel:${STORE_INFO.phoneRaw}`}
        className="w-11 h-11 bg-green-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-green-600 transition-all no-underline hover:scale-110"
        title={`Gọi ${STORE_INFO.phone}`}
      >
        <Phone size={18} />
      </a>
    </div>
  )
}
