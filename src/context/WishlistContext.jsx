import { createContext, useState } from 'react'

export const WishlistContext = createContext()

export function WishlistProvider({ children }){
  const [wishlist, setWishlist] = useState([])

  const agregarAWishlist = (producto) => {
    if (!wishlist.some(p => p.id === producto.id)){
      setWishlist([...wishlist, producto])
    }
  }

  const eliminarDeWishlist = (id) => {
    setWishlist(wishlist.filter(p => p.id !== id))
  }

  return (
    <WishlistContext.Provider value={{ wishlist, agregarAWishlist, eliminarDeWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}
