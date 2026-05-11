import { useEffect } from 'react'
import { CheckCircle, XCircle, Info, X } from 'lucide-react'

const icons = {
  success: CheckCircle,
  error: XCircle,
  info: Info,
}

const colors = {
  success: 'bg-green-500',
  error: 'bg-sale-red',
  info: 'bg-brand-secondary',
}

export default function Toast({ message, type = 'success', visible, onClose }) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onClose, 3000)
      return () => clearTimeout(timer)
    }
  }, [visible, onClose])

  if (!visible) return null

  const Icon = icons[type]

  return (
    <div className="fixed top-4 right-4 z-[200] animate-slide-down-toast">
      <div className={`${colors[type]} text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 min-w-[300px]`}>
        <Icon size={20} />
        <span className="flex-1 text-sm font-medium">{message}</span>
        <button onClick={onClose} className="p-0.5 hover:bg-white/20 rounded cursor-pointer">
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
