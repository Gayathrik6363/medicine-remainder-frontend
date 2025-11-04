import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api.js'
import { toast } from 'react-toastify'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  async function onSubmit(e) {
    e.preventDefault()
    try {
      const { data } = await api.post('/api/auth/login', { email, password })
      localStorage.setItem('token', data.token)
      toast.success('Logged in')
      navigate('/')
    } catch (e) { toast.error(e?.response?.data?.error || 'Login failed') }
  }

  return (
    <div className="max-w-md mx-auto card mt-10 space-y-4">
      <h1 className="text-xl font-semibold">Login</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="label">Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button className="btn w-full">Login</button>
      </form>
      <div className="text-sm">No account? <Link to="/register" className="underline">Register</Link></div>
    </div>
  )
}

