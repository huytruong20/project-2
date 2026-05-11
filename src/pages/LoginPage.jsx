import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import { useUIStore } from '../store/useUIStore'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login, register, isAuthenticated } = useAuthStore()
  const showToast = useUIStore((s) => s.showToast)
  const [isLogin, setIsLogin] = useState(true)
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')

  if (isAuthenticated) {
    navigate('/account')
    return null
  }

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isLogin) {
      const result = login(form.email, form.password)
      if (result.success) {
        showToast('Đăng nhập thành công!', 'success')
        navigate('/account')
      } else {
        setError(result.error)
      }
    } else {
      if (form.password !== form.confirmPassword) {
        setError('Mật khẩu không khớp')
        return
      }
      if (form.password.length < 6) {
        setError('Mật khẩu tối thiểu 6 ký tự')
        return
      }
      const result = register(form)
      if (result.success) {
        showToast('Đăng ký thành công!', 'success')
        navigate('/account')
      } else {
        setError(result.error)
      }
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-center mb-8">{isLogin ? 'Đăng nhập' : 'Đăng ký'}</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        {!isLogin && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Họ tên</label>
              <input value={form.fullName} onChange={handleChange('fullName')} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-navy" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
              <input value={form.phone} onChange={handleChange('phone')} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-navy" />
            </div>
          </>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" value={form.email} onChange={handleChange('email')} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-navy" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
          <input type="password" value={form.password} onChange={handleChange('password')} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-navy" required />
        </div>
        {!isLogin && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Xác nhận mật khẩu</label>
            <input type="password" value={form.confirmPassword} onChange={handleChange('confirmPassword')} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-navy" required />
          </div>
        )}

        {error && <p className="text-sm text-sale-red">{error}</p>}

        <button type="submit" className="w-full py-3 bg-navy text-white font-semibold rounded-lg hover:bg-navy-light transition-colors cursor-pointer">
          {isLogin ? 'Đăng nhập' : 'Đăng ký'}
        </button>

        <p className="text-sm text-center text-gray-500">
          {isLogin ? 'Chưa có tài khoản? ' : 'Đã có tài khoản? '}
          <button
            type="button"
            onClick={() => { setIsLogin(!isLogin); setError('') }}
            className="text-navy font-semibold hover:underline cursor-pointer"
          >
            {isLogin ? 'Đăng ký' : 'Đăng nhập'}
          </button>
        </p>
      </form>
    </div>
  )
}
