import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { UserProvider } from './context/UserContext'
import { CarritoProvider } from './context/CarritoContext'
import { WishlistProvider } from './context/WishlistContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <UserProvider>
      <CarritoProvider>
        <WishlistProvider>
          <App />
        </WishlistProvider>
      </CarritoProvider>
    </UserProvider>
  </React.StrictMode>
)
