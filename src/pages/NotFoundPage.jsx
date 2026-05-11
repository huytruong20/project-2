import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <h1 className="text-8xl font-bold text-gray-200 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Trang không tồn tại</h2>
      <p className="text-gray-500 mb-6">Trang bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
      <Link
        to="/"
        className="inline-flex px-6 py-3 bg-navy text-white rounded-lg font-semibold hover:bg-navy-light transition-colors no-underline"
      >
        ← Về trang chủ
      </Link>
    </div>
  )
}
