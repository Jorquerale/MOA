import { useContext } from 'react'
import { UserContext } from '../context/UserContext'

export default function Profile(){
  const { user } = useContext(UserContext)

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Mi Perfil</h1>
      <p><strong>Nombre:</strong> {user.nombre}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Dirección:</strong> {user.direccion.calle}, {user.direccion.ciudad}, {user.direccion.pais}</p>
    </div>
  )
}
