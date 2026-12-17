function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-blue-600">ShopLite</h1>
        <span className="font-semibold text-slate-700">Cart: 0</span>
      </div>
    </header>
  )
}

export default Header
