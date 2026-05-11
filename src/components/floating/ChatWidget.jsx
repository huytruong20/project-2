import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot } from 'lucide-react'
import { STORE_INFO } from '../../config/constants'

const quickReplies = [
  'Tôi muốn kiểm tra đơn hàng',
  'Chính sách đổi trả',
  'Tư vấn chọn size',
  'Liên hệ hotline',
]

const autoResponses = {
  'đơn hàng': `Để kiểm tra đơn hàng, bạn vui lòng truy cập mục "Theo dõi đơn hàng" và nhập mã đơn hàng nhé!`,
  'đổi trả': `HuyTruongStore hỗ trợ đổi trả trong 30 ngày. Sản phẩm cần còn nguyên tem, nhãn mác. Liên hệ hotline ${STORE_INFO.phone} để được hỗ trợ!`,
  'size': `Hướng dẫn chọn size:\n- Đo chiều dài bàn chân (cm)\n- Size 39 = 24.5cm\n- Size 40 = 25cm\n- Size 41 = 25.5cm\n- Size 42 = 26cm\n- Size 43 = 27cm\nNếu cần tư vấn thêm, gọi ${STORE_INFO.phone}!`,
  'hotline': `Hotline HuyTruongStore: ${STORE_INFO.phone}\nZalo: ${STORE_INFO.phone}\nEmail: ${STORE_INFO.email}\nChúng tôi hỗ trợ 8:00 - 22:00 hàng ngày!`,
  'default': `Cảm ơn bạn đã liên hệ HuyTruongStore! Nhân viên sẽ phản hồi sớm nhất. Bạn cũng có thể gọi trực tiếp ${STORE_INFO.phone} để được hỗ trợ nhanh hơn.`,
}

function getAutoResponse(message) {
  const lower = message.toLowerCase()
  for (const [key, response] of Object.entries(autoResponses)) {
    if (key !== 'default' && lower.includes(key)) return response
  }
  return autoResponses.default
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: `Xin chào! 👋 Chào mừng bạn đến HuyTruongStore. Tôi có thể giúp gì cho bạn?` },
  ])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = (text) => {
    if (!text.trim()) return
    const userMsg = { from: 'user', text: text.trim() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')

    setTimeout(() => {
      const botMsg = { from: 'bot', text: getAutoResponse(text) }
      setMessages((prev) => [...prev, botMsg])
    }, 800)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <>
      {/* Chat button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 right-6 z-50 w-14 h-14 bg-gradient-to-br from-primary to-primary-dark text-white rounded-full shadow-xl flex items-center justify-center cursor-pointer hover:scale-110 transition-transform animate-pulse-glow"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[calc(100vh-6rem)] bg-white dark:bg-dark-card rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-bounce-in border border-gray-200 dark:border-dark-border">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-primary-dark text-white p-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot size={22} />
              </div>
              <div>
                <h3 className="font-bold text-sm">HuyTruongStore</h3>
                <p className="text-xs text-white/80">Hỗ trợ trực tuyến</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-white/20 rounded-full transition-colors cursor-pointer">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line ${
                    msg.from === 'user'
                      ? 'bg-primary text-white rounded-br-md'
                      : 'bg-gray-100 dark:bg-dark-border text-gray-800 dark:text-gray-200 rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick replies */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5 shrink-0">
              {quickReplies.map((text) => (
                <button
                  key={text}
                  onClick={() => sendMessage(text)}
                  className="px-3 py-1.5 bg-primary-50 dark:bg-primary/10 text-primary dark:text-primary-light text-xs font-medium rounded-full hover:bg-primary-100 dark:hover:bg-primary/20 transition-colors cursor-pointer"
                >
                  {text}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-gray-200 dark:border-dark-border flex gap-2 shrink-0">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập tin nhắn..."
              className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-dark-border text-sm rounded-full outline-none focus:ring-2 focus:ring-primary/30 dark:text-white"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-dark transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
