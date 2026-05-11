import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header/Header'
import Footer from './Footer/Footer'
import FloatingActions from '../floating/FloatingActions'
import ChatWidget from '../floating/ChatWidget'
import CartDrawer from '../cart/CartDrawer'
import QuickViewModal from '../product/QuickViewModal'
import Toast from '../ui/Toast'
import { useUIStore } from '../../store/useUIStore'
import { useThemeStore } from '../../store/useThemeStore'

export default function PageLayout() {
  const { toast, hideToast } = useUIStore()
  const initTheme = useThemeStore((s) => s.initTheme)

  useEffect(() => {
    initTheme()
  }, [initTheme])

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-dark-bg transition-colors duration-300">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
      <ChatWidget />
      <CartDrawer />
      <QuickViewModal />
      <Toast message={toast.message} type={toast.type} visible={toast.visible} onClose={hideToast} />
    </div>
  )
}
