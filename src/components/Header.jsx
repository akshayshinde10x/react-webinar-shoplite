import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="text-2xl font-bold text-blue-600">ShopLite</Link>
        <span className="font-semibold text-slate-700">Cart: 0</span>
      </div>
    </header>
  )
}

export default Header
