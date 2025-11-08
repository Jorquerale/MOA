import { createContext, useState } from 'react'

export const UserContext = createContext()

export function UserProvider({ children }){
  const [user, setUser] = useState({
    nombre: "Alejandra Jorquera",
    email: "ale@example.com",
    direccion: {
      calle: "Av. Siempre Viva 123",
      ciudad: "Santiago",
      pais: "Chile"
    }
  })

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  )
}
