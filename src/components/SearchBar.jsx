function SearchBar({ search, onSearch }) {
  return (
    <input
      type="text"
      value={search}
      onChange={(e) => onSearch(e.target.value)}
      placeholder="Search products..."
      className="w-full border border-slate-200 rounded-lg px-4 py-3 mb-8 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  )
}

export default SearchBar
