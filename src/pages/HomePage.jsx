import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import { getProducts } from '../services/productService'

function HomePage({ onAddToCart }) {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Loader />
  if (error) return <ErrorMessage text={error} />

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="max-w-6xl mx-auto px-6 py-8">
      <SearchBar search={search} onSearch={setSearch} />

      {filtered.length === 0 && (
        <p className="text-center text-slate-500">No products match "{search}"</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <ProductCard key={p.id} {...p} onAddToCart={onAddToCart} />
        ))}
      </div>
    </main>
  )
}

export default HomePage
