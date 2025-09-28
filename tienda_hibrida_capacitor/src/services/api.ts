import axios from 'axios'
const API_BASE = 'http://localhost:4000'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
})

export async function login(email: string, password: string) {
  // mock: json-server doesn't support /auth/login by default, so we query users
  const res = await api.get('/users', { params: { email, password } })
  const users = res.data
  if (users && users.length > 0) return users[0]
  throw new Error('Invalid credentials')
}

export async function fetchProducts() {
  const res = await api.get('/products')
  return res.data
}

export async function fetchProduct(id: string) {
  const res = await api.get(`/products/${id}`)
  return res.data
}

export default api
