function ProductCard({ title, price, image, category }) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col">
      <img src={image} alt={title} className="h-48 object-contain mx-auto mb-4" />
      <p className="text-xs uppercase text-slate-400 mb-1">{category}</p>
      <h3 className="font-semibold line-clamp-2 flex-1">{title}</h3>
      <p className="text-lg font-bold text-blue-600 mt-2">${price}</p>
    </div>
  )
}

export default ProductCard
