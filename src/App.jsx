import Header from './components/Header'
import ProductCard from './components/ProductCard'
import products from './data/products'

function App() {
  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </main>
    </>
  )
}

export default App
