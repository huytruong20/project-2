import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCartStore } from '../../store/useCartStore'
import { formatCurrency } from '../../utils/formatCurrency'
import ProductImage from '../product/ProductImage'

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCartStore()

  return (
    <div className="flex gap-3 p-4 border-b border-gray-100 dark:border-dark-border">
      <div className="w-20 h-20 rounded-md overflow-hidden shrink-0">
        <ProductImage src={item.image} alt={item.name} className="w-full h-full" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-gray-800 dark:text-gray-200 line-clamp-2">{item.name}</h4>
        <p className="text-xs text-gray-400 mt-0.5">{item.brand} {item.size ? `• Size ${item.size}` : ''}</p>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center border border-gray-200 dark:border-dark-border rounded-md">
            <button
              onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="w-7 h-7 flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-border disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
            >
              <Minus size={12} />
            </button>
            <span className="w-8 text-center text-sm font-medium dark:text-white">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-border cursor-pointer"
            >
              <Plus size={12} />
            </button>
          </div>
          <span className="text-sm font-semibold text-sale-red">{formatCurrency(item.price * item.quantity)}</span>
        </div>
      </div>
      <button
        onClick={() => removeItem(item.productId, item.size)}
        className="self-start p-1 text-gray-400 hover:text-sale-red transition-colors cursor-pointer"
      >
        <Trash2 size={16} />
      </button>
    </div>
  )
}
