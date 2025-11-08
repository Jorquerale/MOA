import { useContext } from 'react'
import { WishlistContext } from '../context/WishlistContext'
import { CarritoContext } from '../context/CarritoContext'

export default function Wishlist(){
  const { wishlist, eliminarDeWishlist } = useContext(WishlistContext)
  const { agregarAlCarrito } = useContext(CarritoContext)

  if (wishlist.length === 0) return <p className="text-center">No tienes productos en tu lista de deseos 💖</p>

  return (
    <div className="max-w-2xl mx-auto bg-white shadow rounded-xl p-6">
      <h1 className="text-2xl font-bold mb-4">Mi Wishlist</h1>
      {wishlist.map(p => (
        <div key={p.id} className="flex justify-between items-center border-b py-2">
          <span>{p.nombre}</span>
          <div className="flex gap-2">
            <button onClick={() => { agregarAlCarrito(p); eliminarDeWishlist(p.id); }} className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Agregar al carrito</button>
            <button onClick={() => eliminarDeWishlist(p.id)} className="text-red-500 hover:underline text-sm">Quitar</button>
          </div>
        </div>
      ))}
    </div>
  )
}
