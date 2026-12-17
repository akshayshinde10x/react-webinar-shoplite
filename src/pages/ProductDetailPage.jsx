import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import { getProduct } from '../services/productService'

function ProductDetailPage({ onAddToCart }) {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    getProduct(id)
      .then(setProduct)
      .catch((e) => setError(e.message))
  }, [id])

  if (error) return <ErrorMessage text={error} />
  if (!product) return <Loader />

  return (
    <main className="max-w-5xl mx-auto px-6 py-8">
      <Link to="/" className="text-blue-600 hover:underline">&larr; Back to products</Link>

      <div className="bg-white rounded-2xl shadow-sm mt-6 p-8 grid md:grid-cols-2 gap-10">
        <img src={product.image} alt={product.title} className="h-80 object-contain mx-auto" />
        <div>
          <p className="text-sm uppercase text-slate-400">{product.category}</p>
          <h2 className="text-3xl font-bold mt-2">{product.title}</h2>
          <p className="text-3xl font-bold text-blue-600 mt-4">${product.price}</p>
          <p className="text-slate-600 mt-6 leading-relaxed">{product.description}</p>
          <button
            onClick={onAddToCart}
            className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg px-8 py-3 transition"
          >
            Add to cart
          </button>
        </div>
      </div>
    </main>
  )
}

export default ProductDetailPage
