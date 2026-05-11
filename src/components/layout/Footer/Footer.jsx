import { Link } from 'react-router-dom'
import { Globe, MessageCircleMore, Music, Mail, Phone, MapPin } from 'lucide-react'
import { STORE_INFO, SOCIAL_LINKS } from '../../../config/constants'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center">
                <span className="text-white font-extrabold text-lg">H</span>
              </div>
              <span className="font-extrabold text-xl">{STORE_INFO.name}</span>
            </div>
            <div className="space-y-2.5 text-sm text-gray-400">
              <p className="flex items-start gap-2">
                <MapPin size={16} className="shrink-0 mt-0.5 text-primary-light" />
                {STORE_INFO.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-primary-light" />
                <a href={`tel:${STORE_INFO.phoneRaw}`} className="text-white font-semibold hover:text-primary-light transition-colors no-underline">{STORE_INFO.phone}</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={16} className="shrink-0 text-primary-light" />
                {STORE_INFO.email}
              </p>
            </div>
            <div className="flex items-center gap-3 mt-5">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-primary hover:border-primary transition-all no-underline text-gray-400 hover:text-white">
                <Globe size={18} />
              </a>
              <a href={SOCIAL_LINKS.zalo} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-primary hover:border-primary transition-all no-underline text-gray-400 hover:text-white">
                <MessageCircleMore size={18} />
              </a>
              <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-primary hover:border-primary transition-all no-underline text-gray-400 hover:text-white">
                <Music size={18} />
              </a>
            </div>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-base font-bold mb-4 text-white">CHÍNH SÁCH</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/pages/chinh-sach-van-chuyen" className="text-gray-400 hover:text-primary-light transition-colors no-underline">Chính sách vận chuyển</Link></li>
              <li><Link to="/pages/chinh-sach-doi-tra" className="text-gray-400 hover:text-primary-light transition-colors no-underline">Chính sách đổi trả</Link></li>
              <li><Link to="/pages/chinh-sach-bao-mat" className="text-gray-400 hover:text-primary-light transition-colors no-underline">Chính sách bảo mật</Link></li>
              <li><Link to="/pages/chinh-sach-kiem-hang" className="text-gray-400 hover:text-primary-light transition-colors no-underline">Chính sách kiểm hàng</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-base font-bold mb-4 text-white">HỖ TRỢ</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/pages/about" className="text-gray-400 hover:text-primary-light transition-colors no-underline">Giới thiệu</Link></li>
              <li><Link to="/order-tracking" className="text-gray-400 hover:text-primary-light transition-colors no-underline">Theo dõi đơn hàng</Link></li>
              <li><Link to="/collections/san-pham-flash-sale" className="text-gray-400 hover:text-primary-light transition-colors no-underline">Flash Sale</Link></li>
              <li><Link to="/account/login" className="text-gray-400 hover:text-primary-light transition-colors no-underline">Tài khoản</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-base font-bold mb-4 text-white">ĐĂNG KÝ NHẬN TIN</h3>
            <p className="text-sm text-gray-400 mb-4">Nhận ưu đãi độc quyền từ HuyTruongStore</p>
            <form
              onSubmit={(e) => { e.preventDefault(); setEmail(''); alert('Đăng ký thành công!') }}
              className="flex"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email của bạn"
                className="flex-1 px-3 py-2.5 text-sm bg-white/5 border border-white/10 rounded-l-lg text-white placeholder-gray-500 outline-none focus:border-primary"
                required
              />
              <button type="submit" className="px-4 py-2.5 bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-bold rounded-r-lg hover:shadow-lg hover:shadow-primary/30 transition-all cursor-pointer">
                ĐĂNG KÝ
              </button>
            </form>

            <div className="mt-6">
              <p className="text-xs text-gray-500 mb-2">Thanh toán</p>
              <div className="flex items-center gap-2">
                {['VISA', 'MC', 'JCB', 'MOMO', 'COD'].map((method) => (
                  <div key={method} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-bold text-gray-400">
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} {STORE_INFO.name}. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Liên hệ: <a href={`tel:${STORE_INFO.phoneRaw}`} className="text-primary-light no-underline font-medium">{STORE_INFO.phone}</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
