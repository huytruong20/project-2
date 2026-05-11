export const STORE_NAME = 'HuyTruongStore'
export const STORE_SLOGAN = 'Giày Thể Thao Chính Hãng'

export const STORE_INFO = {
  name: 'HuyTruongStore',
  fullName: 'CỬA HÀNG HUYTRUONGSTORE',
  address: '123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
  phone: '0931 619 177',
  phoneRaw: '0931619177',
  email: 'contact@huytruongstore.vn',
  hotline: '0931 619 177',
}

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/huytruongstore',
  zalo: 'https://zalo.me/huytruongstore',
  tiktok: 'https://tiktok.com/@huytruongstore',
  instagram: 'https://instagram.com/huytruongstore',
}

export const PROMO_MESSAGES = [
  'NHẬP MÃ: SNEAKER80K - Giảm 80K cho đơn từ 950K',
  'NHẬP MÃ: SPORT100K - Giảm 100K cho đơn từ 1.200K',
  'FREESHIP cho đơn hàng từ 500K',
]

export const PRODUCTS_PER_PAGE = 20

export const FREE_SHIPPING_THRESHOLD = 500000
export const SHIPPING_COST = 30000

export const BRANDS = ['Nike', 'Adidas', 'New Balance', 'Asics', 'Puma']

export const CATEGORIES = [
  { id: 'running', name: 'Giày Chạy Bộ', slug: 'giay-chay-bo' },
  { id: 'training', name: 'Giày Tập Luyện', slug: 'giay-tap-luyen' },
  { id: 'basketball', name: 'Giày Bóng Rổ', slug: 'giay-bong-ro' },
  { id: 'casual', name: 'Giày Thời Trang', slug: 'giay-thoi-trang' },
  { id: 'sandals', name: 'Dép & Sandal', slug: 'dep-sandal' },
  { id: 'clothing', name: 'Quần Áo', slug: 'quan-ao' },
  { id: 'socks', name: 'Vớ Thể Thao', slug: 'vo-the-thao' },
  { id: 'accessories', name: 'Phụ Kiện', slug: 'phu-kien' },
]

export const GENDERS = [
  { id: 'male', name: 'Nam' },
  { id: 'female', name: 'Nữ' },
  { id: 'unisex', name: 'Unisex' },
]

export const PRICE_RANGES = [
  { id: 'under-500', name: 'Dưới 500.000₫', min: 0, max: 500000 },
  { id: '500-1m', name: '500.000₫ - 1.000.000₫', min: 500000, max: 1000000 },
  { id: '1m-2m', name: '1.000.000₫ - 2.000.000₫', min: 1000000, max: 2000000 },
  { id: '2m-3m', name: '2.000.000₫ - 3.000.000₫', min: 2000000, max: 3000000 },
  { id: '3m-5m', name: '3.000.000₫ - 5.000.000₫', min: 3000000, max: 5000000 },
  { id: 'over-5m', name: 'Trên 5.000.000₫', min: 5000000, max: Infinity },
]

export const SIZES = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46]

export const MATERIALS = [
  { id: 'mesh', name: 'Vải Mesh' },
  { id: 'leather', name: 'Da' },
  { id: 'synthetic', name: 'Da tổng hợp' },
  { id: 'knit', name: 'Flyknit/Primeknit' },
  { id: 'canvas', name: 'Vải Canvas' },
]

export const SORT_OPTIONS = [
  { id: 'default', name: 'Mặc định' },
  { id: 'name-asc', name: 'Tên A → Z' },
  { id: 'name-desc', name: 'Tên Z → A' },
  { id: 'price-asc', name: 'Giá tăng dần' },
  { id: 'price-desc', name: 'Giá giảm dần' },
  { id: 'newest', name: 'Mới nhất' },
  { id: 'discount', name: 'Giảm giá nhiều nhất' },
]
