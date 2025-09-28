import { useState, useEffect } from 'react'
import { getItem, setItem } from '../utils/storage'

export function useCart() {
  const [items, setItems] = useState<any[]>([])

  useEffect(() => {
    ;(async () => {
      const stored = await getItem('cart')
      if (stored) setItems(stored)
    })()
  }, [])

  useEffect(() => {
    setItem('cart', items)
  }, [items])

  function add(product: any, qty = 1) {
    setItems(prev => {
      const found = prev.find(p => p.id === product.id)
      if (found) return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + qty } : p)
      return [...prev, { ...product, qty }]
    })
  }

  function remove(productId: string) {
    setItems(prev => prev.filter(p => p.id !== productId))
  }

  function clear() { setItems([]) }

  const total = items.reduce((s, i) => s + (i.price || 0) * i.qty, 0)

  return { items, add, remove, clear, total }
}
