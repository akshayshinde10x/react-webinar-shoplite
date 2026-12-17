import { Link } from 'react-router-dom'

function ProductCard({ id, title, price, image, category }) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col">
      <Link to={`/product/${id}`} className="flex-1 flex flex-col">
        <img src={image} alt={title} className="h-48 object-contain mx-auto mb-4" />
        <p className="text-xs uppercase text-slate-400 mb-1">{category}</p>
        <h3 className="font-semibold line-clamp-2 flex-1 hover:text-blue-600">{title}</h3>
      </Link>
      <p className="text-lg font-bold text-blue-600 mt-2">${price}</p>
    </div>
  )
}

export default ProductCard
