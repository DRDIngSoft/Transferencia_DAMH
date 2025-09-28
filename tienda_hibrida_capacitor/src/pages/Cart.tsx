import React from 'react'
import { useCart } from '../hooks/useCart'

export default function Cart() {
  const { items, remove, clear, total } = useCart()
  return (
    <div>
      <h2>Carrito</h2>
      {items.length === 0 && <p>Vacío</p>}
      <ul>
        {items.map(i => (
          <li key={i.id}>{i.name} x {i.qty} - ${i.price} <button onClick={() => remove(i.id)}>Eliminar</button></li>
        ))}
      </ul>
      <p>Total: ${total.toFixed(2)}</p>
      <button onClick={() => alert('Pago simulado')}>Pagar</button>
      <button onClick={clear}>Vaciar</button>
    </div>
  )
}
