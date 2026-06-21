import React from 'react'
import Home from './pages/Home'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom'
import ProductPage from './pages/ProductPage'
import Collection from './pages/Collection'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'

import { ToastContainer } from 'react-toastify'
import AdminPage from './pages/AdminPage'
import Signup from './Components/Signup'
import Login from './Components/Login'
import ListItemsPage from './pages/ListItemsPage'
import AddItems from './Components/AddItems'

const App = () => {

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/product/:id' element={<ProductPage />} />
        <Route path='/Collection' element={<Collection />} />
        <Route path='/About' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/Signup' element={<Signup />} />
        <Route path='Signup/Login' element={<Login />} />
      </Routes>
      <Routes>
        <Route path='/Admin' element={<AdminPage />}>
          <Route path='add' element={<AddItems />} />
          <Route path='List' element={<ListItemsPage />} />
        </Route>
      </Routes>

      <ToastContainer />
      <Footer />
    </div>
  )
}

export default App