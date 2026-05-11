import { useState } from 'react'
import { X, ChevronLeft, ChevronRight, Phone } from 'lucide-react'
import { PROMO_MESSAGES, STORE_INFO } from '../../../config/constants'

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true)
  const [current, setCurrent] = useState(0)

  if (!visible) return null

  return (
    <div className="bg-gradient-to-r from-primary-dark to-primary text-white text-xs sm:text-sm py-2 relative">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <a href={`tel:${STORE_INFO.phoneRaw}`} className="hidden sm:flex items-center gap-1.5 text-white/90 hover:text-white transition-colors no-underline shrink-0">
          <Phone size={13} />
          <span className="font-medium">{STORE_INFO.phone}</span>
        </a>
        <div className="flex items-center gap-3 mx-auto">
          <button
            onClick={() => setCurrent((prev) => (prev - 1 + PROMO_MESSAGES.length) % PROMO_MESSAGES.length)}
            className="text-white/70 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <p className="text-center font-medium tracking-wide">{PROMO_MESSAGES[current]}</p>
          <button
            onClick={() => setCurrent((prev) => (prev + 1) % PROMO_MESSAGES.length)}
            className="text-white/70 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
        <button
          onClick={() => setVisible(false)}
          className="text-white/70 hover:text-white transition-colors cursor-pointer shrink-0"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
