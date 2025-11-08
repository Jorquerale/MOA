import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-center gap-6">
      <Link to="/perfil" className="hover:text-gray-300">Perfil</Link>
      <Link to="/carrito" className="hover:text-gray-300">Carrito</Link>
      <Link to="/wishlist" className="hover:text-gray-300">Wishlist</Link>
    </nav>
  )
}
