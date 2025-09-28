import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchProduct } from '../services/api'
import { useCart } from '../hooks/useCart'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState<any>(null)
  const { add } = useCart()

  useEffect(() => {
    ;(async () => {
      if (!id) return
      const p = await fetchProduct(id)
      setProduct(p)
    })()
  }, [id])

  if (!product) return <p>Cargando...</p>
  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p><b>${product.price}</b></p>
      <button onClick={() => { add(product, 1); alert('Añadido al carrito') }}>Agregar al carrito</button>
    </div>
  )
}
