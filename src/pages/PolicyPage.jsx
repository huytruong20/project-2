import { useParams } from 'react-router-dom'
import Breadcrumb from '../components/ui/Breadcrumb'
import { STORE_INFO } from '../config/constants'

const policies = {
  'chinh-sach-van-chuyen': {
    title: 'Chính Sách Vận Chuyển',
    content: [
      { heading: 'Phạm vi giao hàng', text: 'HuyTruongStore giao hàng toàn quốc thông qua các đơn vị vận chuyển uy tín: GHN, GHTK, J&T Express, Viettel Post.' },
      { heading: 'Thời gian giao hàng', text: 'Nội thành HCM & Hà Nội: 1-2 ngày làm việc. Các tỉnh thành khác: 3-5 ngày làm việc. Vùng sâu, vùng xa: 5-7 ngày làm việc.' },
      { heading: 'Phí vận chuyển', text: `Miễn phí vận chuyển cho đơn hàng từ 500.000₫. Đơn hàng dưới 500.000₫ phí ship 30.000₫.` },
      { heading: 'Kiểm tra hàng', text: 'Quý khách được kiểm tra hàng trước khi thanh toán (đối với đơn COD). Nếu hàng không đúng mô tả, quý khách có quyền từ chối nhận hàng.' },
    ],
  },
  'chinh-sach-doi-tra': {
    title: 'Chính Sách Đổi Trả',
    content: [
      { heading: 'Điều kiện đổi trả', text: 'Sản phẩm còn nguyên tem, nhãn mác, chưa qua sử dụng. Có hóa đơn mua hàng. Trong vòng 30 ngày kể từ ngày nhận hàng.' },
      { heading: 'Trường hợp đổi trả', text: 'Sản phẩm lỗi do nhà sản xuất. Giao sai sản phẩm, sai kích cỡ. Sản phẩm không đúng mô tả trên website.' },
      { heading: 'Quy trình đổi trả', text: `Liên hệ hotline ${STORE_INFO.hotline} hoặc email ${STORE_INFO.email}. Gửi hình ảnh sản phẩm cần đổi trả. Chúng tôi sẽ xử lý trong 1-3 ngày làm việc.` },
    ],
  },
  'chinh-sach-bao-mat': {
    title: 'Chính Sách Bảo Mật',
    content: [
      { heading: 'Thu thập thông tin', text: 'Chúng tôi thu thập thông tin cá nhân khi bạn đăng ký tài khoản, đặt hàng: họ tên, email, số điện thoại, địa chỉ giao hàng.' },
      { heading: 'Sử dụng thông tin', text: 'Thông tin được sử dụng để xử lý đơn hàng, liên hệ giao hàng, gửi thông tin khuyến mãi (có sự đồng ý).' },
      { heading: 'Bảo vệ thông tin', text: 'Chúng tôi cam kết bảo mật thông tin khách hàng, không chia sẻ cho bên thứ ba trừ khi có yêu cầu pháp lý.' },
    ],
  },
  about: {
    title: 'Giới Thiệu HuyTruongStore',
    content: [
      { heading: 'Về chúng tôi', text: 'HuyTruongStore là cửa hàng chuyên phân phối giày thể thao chính hãng từ các thương hiệu hàng đầu thế giới: Nike, Adidas, Puma, Asics, New Balance.' },
      { heading: 'Sứ mệnh', text: 'Mang đến cho khách hàng Việt Nam những sản phẩm thể thao chính hãng với giá tốt nhất, dịch vụ tận tâm nhất.' },
      { heading: 'Cam kết', text: '100% sản phẩm chính hãng. Đổi trả trong 30 ngày. Giao hàng toàn quốc. Hỗ trợ 24/7.' },
      { heading: 'Liên hệ', text: `Địa chỉ: ${STORE_INFO.address}. Hotline: ${STORE_INFO.hotline}. Email: ${STORE_INFO.email}` },
    ],
  },
}

export default function PolicyPage() {
  const { slug } = useParams()
  const policy = policies[slug]

  if (!policy) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Trang không tồn tại</h1>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 pb-12">
      <Breadcrumb items={[{ label: 'Trang chủ', path: '/' }, { label: policy.title }]} />
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{policy.title}</h1>
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
        {policy.content.map((section, i) => (
          <div key={i}>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">{section.heading}</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{section.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
