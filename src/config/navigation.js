export const mainMenu = [
  { label: 'TRANG CHỦ', path: '/' },
  {
    label: 'GIÀY THỂ THAO',
    path: '/collections/giay-the-thao',
    children: [
      { label: 'Giày Chạy Bộ', path: '/collections/giay-chay-bo' },
      { label: 'Giày Tập Luyện', path: '/collections/giay-tap-luyen' },
      { label: 'Giày Bóng Rổ', path: '/collections/giay-bong-ro' },
      { label: 'Giày Thời Trang', path: '/collections/giay-thoi-trang' },
      { label: 'Dép & Sandal', path: '/collections/dep-sandal' },
    ],
  },
  {
    label: 'QUẦN ÁO',
    path: '/collections/quan-ao',
    children: [
      { label: 'Áo Thể Thao Nam', path: '/collections/ao-the-thao-nam' },
      { label: 'Áo Thể Thao Nữ', path: '/collections/ao-the-thao-nu' },
      { label: 'Quần Thể Thao Nam', path: '/collections/quan-the-thao-nam' },
      { label: 'Quần Thể Thao Nữ', path: '/collections/quan-the-thao-nu' },
      { label: 'Bộ Thể Thao', path: '/collections/bo-the-thao' },
    ],
  },
  {
    label: 'PHỤ KIỆN',
    path: '/collections/phu-kien',
    children: [
      { label: 'Kính Thể Thao', path: '/collections/kinh-the-thao' },
      { label: 'Tai Nghe', path: '/collections/tai-nghe' },
      { label: 'Balo & Túi', path: '/collections/balo-tui' },
      { label: 'Nón & Mũ', path: '/collections/non-mu' },
      { label: 'Phụ Kiện Khác', path: '/collections/phu-kien-khac' },
    ],
  },
  { label: 'VỚ', path: '/collections/vo-the-thao' },
  {
    label: 'SALE %',
    path: '/collections/san-pham-flash-sale',
    highlight: true,
  },
  {
    label: 'THƯƠNG HIỆU',
    path: '/collections/thuong-hieu',
    children: [
      { label: 'Nike', path: '/collections/nike' },
      { label: 'Adidas', path: '/collections/adidas' },
      { label: 'New Balance', path: '/collections/new-balance' },
      { label: 'Asics', path: '/collections/asics' },
      { label: 'Puma', path: '/collections/puma' },
    ],
  },
]
