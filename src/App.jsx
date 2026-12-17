import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import ProductDetailPage from './pages/ProductDetailPage'

function App() {
  const [cartCount, setCartCount] = useState(0)

  const addToCart = () => setCartCount((c) => c + 1)

  return (
    <>
      <Header cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<HomePage onAddToCart={addToCart} />} />
        <Route path="/product/:id" element={<ProductDetailPage onAddToCart={addToCart} />} />
      </Routes>
    </>
  )
}

export default App
