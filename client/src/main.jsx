import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {ShopContextProvider, AuthContextProvider } from './ContextApi/ContextApi.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <ShopContextProvider>
    <AuthContextProvider>
      <App/>
    </AuthContextProvider>
  </ShopContextProvider>
  </BrowserRouter>
)
