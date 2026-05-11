import { Link } from 'react-router-dom'
import { STORE_NAME } from '../../../config/constants'

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 no-underline shrink-0">
      <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-md">
        <span className="text-white font-extrabold text-lg">H</span>
      </div>
      <div className="hidden sm:block">
        <span className="text-primary-dark dark:text-white font-extrabold text-xl tracking-tight">{STORE_NAME}</span>
      </div>
    </Link>
  )
}
