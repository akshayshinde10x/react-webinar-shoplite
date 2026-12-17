import { useState } from 'react'
import Header from './components/Header'
import ProductCard from './components/ProductCard'
import SearchBar from './components/SearchBar'
import products from './data/products'

function App() {
  const [search, setSearch] = useState('')

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <SearchBar search={search} onSearch={setSearch} />

        {filtered.length === 0 && (
          <p className="text-center text-slate-500">No products match "{search}"</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </main>
    </>
  )
}

export default App
