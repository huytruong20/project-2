import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { mainMenu } from '../../../config/navigation'
import Drawer from '../../ui/Drawer'

export default function MobileMenu({ isOpen, onClose }) {
  const [expandedMenu, setExpandedMenu] = useState(null)

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Menu" side="left" width="w-[300px]">
      <nav className="py-2">
        {mainMenu.map((item) => (
          <div key={item.label}>
            <div className="flex items-center">
              <Link
                to={item.path}
                onClick={onClose}
                className={`flex-1 px-4 py-3 text-sm font-semibold no-underline ${
                  item.highlight ? 'text-sale-red' : 'text-gray-700'
                } hover:bg-gray-50 transition-colors`}
              >
                {item.label}
              </Link>
              {item.children && (
                <button
                  onClick={() => setExpandedMenu(expandedMenu === item.label ? null : item.label)}
                  className="px-4 py-3 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${expandedMenu === item.label ? 'rotate-180' : ''}`}
                  />
                </button>
              )}
            </div>
            {item.children && expandedMenu === item.label && (
              <div className="bg-gray-50 border-y border-gray-100">
                {item.children.map((child) => (
                  <Link
                    key={child.path}
                    to={child.path}
                    onClick={onClose}
                    className="block pl-8 pr-4 py-2.5 text-sm text-gray-600 hover:text-navy transition-colors no-underline"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </Drawer>
  )
}
