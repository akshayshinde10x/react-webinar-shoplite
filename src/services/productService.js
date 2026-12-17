import localProducts from '../data/products.json'

const BASE_URL = 'https://fakestoreapi.com'
const USE_LOCAL = false // true = offline fallback

export async function getProducts() {
  if (USE_LOCAL) return localProducts

  const res = await fetch(`${BASE_URL}/products`)
  if (!res.ok) throw new Error('Could not load products')
  return res.json()
}

export async function getProduct(id) {
  if (USE_LOCAL) return localProducts.find((p) => p.id === Number(id))

  const res = await fetch(`${BASE_URL}/products/${id}`)
  if (!res.ok) throw new Error('Product not found')
  return res.json()
}
