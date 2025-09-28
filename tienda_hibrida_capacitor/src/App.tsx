import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import './styles.css'

export default function App() {
  return (
    <div>
      <header className='app-header'>
        <Link to='/'><h1>TiendaHibrida</h1></Link>
        <nav>
          <Link to='/cart'>Carrito</Link> | <Link to='/login'>Login</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/product/:id' element={<ProductDetail/>} />
          <Route path='/cart' element={<Cart/>} />
        </Routes>
      </main>
    </div>
  )
}
