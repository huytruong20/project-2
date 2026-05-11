import { useState, useRef, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function SearchBar() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
      setIsOpen(false)
      setQuery('')
    }
  }

  return (
    <div className="relative">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors cursor-pointer"
          aria-label="Tìm kiếm"
        >
          <Search size={20} />
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="flex items-center">
          <div className="flex items-center bg-gray-100 dark:bg-dark-border rounded-full px-3 py-1.5">
            <Search size={16} className="text-gray-400 mr-2" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm kiếm sản phẩm..."
              className="bg-transparent border-none outline-none text-sm w-40 sm:w-56 dark:text-white"
            />
            <button
              type="button"
              onClick={() => { setIsOpen(false); setQuery('') }}
              className="p-0.5 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
