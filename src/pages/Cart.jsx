import { useContext } from 'react'
import { CarritoContext } from '../context/CarritoContext'

export default function Cart(){
  const { carrito, eliminarDelCarrito, vaciarCarrito } = useContext(CarritoContext)

  const total = carrito.reduce((acc, p) => acc + (p.precio || 0) * (p.cantidad || 1), 0)

  if (carrito.length === 0) return <p className="text-center">Tu carrito está vacío 🛍️</p>

  return (
    <div className="max-w-2xl mx-auto bg-white shadow rounded-xl p-6">
      <h1 className="text-2xl font-bold mb-4">Mi Carrito</h1>
      {carrito.map(p => (
        <div key={p.id} className="flex justify-between items-center border-b py-2">
          <div>
            <div className="font-semibold">{p.nombre}</div>
            <div className="text-sm text-gray-500">Cantidad: {p.cantidad}</div>
          </div>
          <div className="text-right">
            <div>${p.precio * p.cantidad}</div>
            <button onClick={() => eliminarDelCarrito(p.id)} className="text-red-500 hover:underline text-sm mt-1">Eliminar</button>
          </div>
        </div>
      ))}
      <h2 className="mt-4 text-lg font-semibold">Total: ${total}</h2>
      <div className="mt-4 flex gap-2">
        <button onClick={() => vaciarCarrito()} className="px-4 py-2 bg-red-600 text-white rounded">Vaciar carrito</button>
        <button className="px-4 py-2 bg-green-600 text-white rounded">Pagar</button>
      </div>
    </div>
  )
}
