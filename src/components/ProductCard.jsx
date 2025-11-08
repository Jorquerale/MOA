export default function ProductCard({ product, onAddCart, onAddWishlist }){
  return (
    <div className="border rounded-lg p-4 bg-white">
      <div className="h-40 bg-gray-50 flex items-center justify-center mb-4">
        <span className="text-sm text-gray-400">Imagen</span>
      </div>
      <h3 className="font-semibold">{product.nombre}</h3>
      <p className="text-sm text-gray-600">{product.descripcion}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-bold">${product.precio}</span>
        <div className="flex gap-2">
          <button onClick={() => onAddCart && onAddCart(product)} className="px-3 py-1 bg-blue-600 text-white rounded">Agregar</button>
          <button onClick={() => onAddWishlist && onAddWishlist(product)} className="px-3 py-1 bg-pink-500 text-white rounded">❤</button>
        </div>
      </div>
    </div>
  )
}
