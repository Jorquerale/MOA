import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Profile from './pages/Profile'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'

export default function App(){
  return (
    <BrowserRouter>
      <Navbar />
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Profile />} />
          <Route path="/perfil" element={<Profile />} />
          <Route path="/carrito" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
