import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar({ theme, setTheme }) {
  const navigate = useNavigate()
  const isAuthed = !!localStorage.getItem('token')
  return (
    <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="font-semibold">Medicine Tracker</Link>
        {isAuthed && (
          <nav className="flex gap-3 text-sm">
            <Link to="/" className="hover:underline">Dashboard</Link>
            <Link to="/add" className="hover:underline">Add Medicine</Link>
            <Link to="/history" className="hover:underline">History</Link>
            <Link to="/calendar" className="hover:underline">Calendar</Link>
            <Link to="/settings" className="hover:underline">Settings</Link>
          </nav>
        )}
        <div className="ml-auto flex items-center gap-3">
          <button className="btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? 'Light' : 'Dark'}</button>
          {isAuthed ? (
            <button className="btn" onClick={() => { localStorage.removeItem('token'); navigate('/login') }}>Logout</button>
          ) : (
            <Link to="/login" className="btn">Login</Link>
          )}
        </div>
      </div>
    </div>
  )
}

