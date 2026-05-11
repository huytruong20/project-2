import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Trophy, Star, Truck, Shield, Clock, Flame, Sparkles, TrendingUp } from 'lucide-react'
import ProductGrid from '../components/product/ProductGrid'
import { products } from '../data/products'
import { BRANDS, STORE_INFO } from '../config/constants'
import { useState, useEffect } from 'react'

function CountdownTimer() {
  const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const now = new Date()
    const endOfDay = new Date(now)
    endOfDay.setHours(23, 59, 59, 999)

    const tick = () => {
      const diff = endOfDay - new Date()
      if (diff <= 0) return
      setTime({
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center gap-1.5">
      {[
        { val: time.hours, label: 'Giờ' },
        { val: time.minutes, label: 'Phút' },
        { val: time.seconds, label: 'Giây' },
      ].map((item, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <div className="bg-white dark:bg-dark-card text-sale-red font-mono font-bold text-lg w-10 h-10 rounded-lg flex items-center justify-center shadow-md">
            {String(item.val).padStart(2, '0')}
          </div>
          {i < 2 && <span className="text-white font-bold text-xl">:</span>}
        </div>
      ))}
    </div>
  )
}

export default function HomePage() {
  const flashSaleProducts = products.filter((p) => p.tags?.includes('flash-sale')).sort((a, b) => b.discountPercent - a.discountPercent).slice(0, 8)
  const newProducts = products.filter((p) => p.tags?.includes('new')).slice(0, 4)
  const bestSellers = products.filter((p) => p.tags?.includes('best-seller')).slice(0, 4)
  const hotProducts = products.filter((p) => p.tags?.includes('hot-sale')).slice(0, 8)

  return (
    <div>
      {/* Hero Banner - Kipchoge x Asics */}
      <div className="relative overflow-hidden">
        <img src="/images/hero/kipchoge-kayano.svg" alt="Asics GEL-Kayano 31 - Kipchoge's Choice" className="w-full h-auto hidden md:block" />
        <div className="md:absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 md:bg-transparent">
          <div className="max-w-7xl mx-auto px-4 py-16 sm:py-24 md:py-0 md:h-full md:flex md:items-center relative z-10">
            <div className="md:hidden">
              <span className="inline-flex items-center gap-2 bg-primary/20 text-primary-light text-sm font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-primary/30">
                <Trophy size={16} /> KIPCHOGE'S CHOICE
              </span>
              <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-4">
                ASICS<br />
                <span className="bg-gradient-to-r from-primary-light to-blue-300 bg-clip-text text-transparent">GEL-KAYANO 31</span>
              </h1>
              <p className="text-blue-200/80 text-lg mb-8 max-w-md leading-relaxed">
                Huyền thoại giày chạy — Lựa chọn của nhà vô địch marathon Eliud Kipchoge.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/products/asics-gel-kayano-31"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-dark text-white px-8 py-4 rounded-xl text-lg font-bold hover:shadow-xl hover:shadow-primary/40 transition-all no-underline hover:scale-105"
                >
                  MUA NGAY <ArrowRight size={20} />
                </Link>
                <Link
                  to="/collections/san-pham-flash-sale"
                  className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-white hover:text-slate-900 transition-all no-underline backdrop-blur-sm"
                >
                  BỘ SƯU TẬP
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust bar */}
      <div className="bg-primary-50 dark:bg-dark-card border-b border-primary-100 dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Truck, text: 'Free ship từ 500K' },
            { icon: Shield, text: '100% Chính hãng' },
            { icon: Trophy, text: 'Top thương hiệu' },
            { icon: Clock, text: `Hỗ trợ: ${STORE_INFO.phone}` },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <Icon size={18} className="text-primary" />
              <span className="font-medium">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-black text-gray-800 dark:text-white mb-8 text-center">THƯƠNG HIỆU ĐẲNG CẤP</h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
          {BRANDS.map((brand) => {
            const slug = brand.toLowerCase().replace(' ', '-')
            return (
              <Link
                key={brand}
                to={`/collections/${slug}`}
                className="group rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all no-underline hover:-translate-y-1 border border-gray-200 dark:border-dark-border hover:border-primary"
              >
                <img src={`/images/brands/${slug}.svg`} alt={brand} className="w-full h-auto group-hover:scale-105 transition-transform duration-300" />
              </Link>
            )
          })}
        </div>
      </div>

      {/* FLASH SALE HÔM NAY */}
      <div className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Zap size={32} className="text-yellow-300" />
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">FLASH SALE HÔM NAY</h2>
                  <p className="text-white/80 text-sm">Kết thúc sau</p>
                </div>
              </div>
              <CountdownTimer />
            </div>
            <Link to="/collections/san-pham-flash-sale" className="text-white text-sm font-bold bg-white/20 px-5 py-2.5 rounded-full hover:bg-white/30 transition-colors flex items-center gap-1.5 no-underline backdrop-blur-sm">
              Xem tất cả <ArrowRight size={16} />
            </Link>
          </div>
          <ProductGrid products={flashSaleProducts} />
        </div>
      </div>

      {/* GIÀY MỚI RA MẮT */}
      <div className="bg-white dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <Sparkles size={22} className="text-white" />
              </div>
              <h2 className="text-2xl font-black text-gray-800 dark:text-white">GIÀY MỚI RA MẮT</h2>
            </div>
            <Link to="/collections/hang-moi" className="text-primary text-sm font-bold hover:underline flex items-center gap-1 no-underline">
              Xem tất cả <ArrowRight size={16} />
            </Link>
          </div>
          <ProductGrid products={newProducts} />
        </div>
      </div>

      {/* TOP BÁN CHẠY */}
      <div className="bg-gray-50 dark:bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                <TrendingUp size={22} className="text-white" />
              </div>
              <h2 className="text-2xl font-black text-gray-800 dark:text-white">TOP BÁN CHẠY</h2>
            </div>
            <Link to="/collections/san-pham-flash-sale" className="text-primary text-sm font-bold hover:underline flex items-center gap-1 no-underline">
              Xem tất cả <ArrowRight size={16} />
            </Link>
          </div>
          <ProductGrid products={bestSellers} />
        </div>
      </div>

      {/* HOT - Sản phẩm nổi bật */}
      <div className="bg-white dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center">
                <Flame size={22} className="text-white" />
              </div>
              <h2 className="text-2xl font-black text-gray-800 dark:text-white">SẢN PHẨM HOT</h2>
            </div>
            <Link to="/collections/san-pham-flash-sale" className="text-primary text-sm font-bold hover:underline flex items-center gap-1 no-underline">
              Xem tất cả <ArrowRight size={16} />
            </Link>
          </div>
          <ProductGrid products={hotProducts} />
        </div>
      </div>

      {/* Accessories Banner */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-primary-dark via-primary to-blue-400 rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-60 h-60 bg-white/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-4xl font-black mb-3">PHỤ KIỆN THỂ THAO ĐẲNG CẤP</h2>
            <p className="text-white/80 mb-8 max-w-lg text-lg">Kính Oakley, tai nghe Beats, tất Nike, balo Adidas — Trang bị hoàn hảo cho mọi buổi tập.</p>
            <Link
              to="/collections/phu-kien"
              className="inline-flex items-center gap-2 bg-white text-primary-dark px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all no-underline hover:scale-105"
            >
              KHÁM PHÁ NGAY <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
