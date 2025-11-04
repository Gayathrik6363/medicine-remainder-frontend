import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api.js'
import { toast } from 'react-toastify'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('patient')
  const navigate = useNavigate()

  async function onSubmit(e) {
    e.preventDefault()
    try {
      const { data } = await api.post('/api/auth/register', { name, email, phone, password, role })
      localStorage.setItem('token', data.token)
      toast.success('Registered')
      navigate('/')
    } catch (e) { toast.error(e?.response?.data?.error || 'Register failed') }
  }

  return (
    <div className="max-w-md mx-auto card mt-10 space-y-4">
      <h1 className="text-xl font-semibold">Register</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="label">Name</label>
          <input className="input" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div>
          <label className="label">Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label">Phone</label>
          <input className="input" value={phone} onChange={e=>setPhone(e.target.value)} />
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <div>
          <label className="label">Role</label>
          <select className="input" value={role} onChange={e=>setRole(e.target.value)}>
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>
        </div>
        <button className="btn w-full">Create account</button>
      </form>
      <div className="text-sm">Have an account? <Link to="/login" className="underline">Login</Link></div>
    </div>
  )
}

