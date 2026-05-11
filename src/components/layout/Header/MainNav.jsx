import { useState } from 'react'
import { Link } from 'react-router-dom'
import { mainMenu } from '../../../config/navigation'
import NavDropdown from './NavDropdown'

export default function MainNav() {
  const [openMenu, setOpenMenu] = useState(null)

  return (
    <nav className="hidden lg:flex items-center gap-0.5">
      {mainMenu.map((item) => (
        <div
          key={item.label}
          className="relative"
          onMouseEnter={() => item.children && setOpenMenu(item.label)}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <Link
            to={item.path}
            className={`px-3 py-2 text-[13px] font-semibold tracking-wide transition-colors no-underline whitespace-nowrap ${
              item.highlight
                ? 'text-sale-red hover:text-red-600 dark:text-red-400'
                : 'text-gray-700 hover:text-primary dark:text-gray-200 dark:hover:text-primary-light'
            }`}
          >
            {item.label}
          </Link>
          {item.children && openMenu === item.label && (
            <NavDropdown items={item.children} onClose={() => setOpenMenu(null)} />
          )}
        </div>
      ))}
    </nav>
  )
}
