import React, { useState } from 'react'
import { login as loginService } from '../services/auth'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('test@ejemplo.com')
  const [password, setPassword] = useState('password')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function onSubmit(e: any) {
    e.preventDefault()
    try {
      setLoading(true)
      await loginService(email, password)
      alert('Login exitoso (mock)')
      navigate('/')
    } catch (err) {
      alert('Login fallido')
    } finally { setLoading(false) }
  }

  return (
    <form onSubmit={onSubmit}>
      <h2>Login</h2>
      <div><input value={email} onChange={e=>setEmail(e.target.value)} placeholder='Email' /></div>
      <div><input value={password} onChange={e=>setPassword(e.target.value)} placeholder='Password' type='password' /></div>
      <div><button type='submit' disabled={loading}>Entrar</button></div>
    </form>
  )
}
