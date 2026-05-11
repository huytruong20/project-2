import { useState, useEffect } from 'react'
import { Menu } from 'lucide-react'
import AnnouncementBar from './AnnouncementBar'
import Logo from './Logo'
import MainNav from './MainNav'
import SearchBar from './SearchBar'
import HeaderActions from './HeaderActions'
import MobileMenu from './MobileMenu'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <AnnouncementBar />
      <header
        className={`sticky top-0 z-50 bg-white dark:bg-dark-card transition-all duration-300 ${
          scrolled ? 'shadow-lg shadow-primary/5' : 'border-b border-gray-200 dark:border-dark-border'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-primary cursor-pointer"
                aria-label="Menu"
              >
                <Menu size={22} />
              </button>
              <Logo />
            </div>
            <MainNav />
            <div className="flex items-center gap-1">
              <SearchBar />
              <HeaderActions />
            </div>
          </div>
        </div>
      </header>
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  )
}
