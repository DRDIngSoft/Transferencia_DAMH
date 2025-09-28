import React, { useEffect, useState } from 'react'
import { fetchProducts } from '../services/api'
import { Link } from 'react-router-dom'

export default function Home() {
  const [products, setProducts] = useState<any[]>([])
  useEffect(() => {
    ;(async () => {
      const p = await fetchProducts()
      setProducts(p)
    })()
  }, [])
  return (
    <div>
      <h2>Productos</h2>
      <div className='product-list'>
        {products.map(p => (
          <div className='card' key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p><b>${p.price}</b></p>
            <Link to={`/product/${p.id}`}>Ver</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
