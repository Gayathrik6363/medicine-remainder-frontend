import React, { useEffect, useState } from 'react'
import api from '../services/api.js'
import { toast } from 'react-toastify'

export default function History() {
  const [logs, setLogs] = useState([])
  useEffect(() => { (async ()=>{
    try { const { data } = await api.get('/api/reminder/history'); setLogs(data) } catch { toast.error('Failed to load history') }
  })() }, [])

  return (
    <div className="card">
      <h1 className="text-xl font-semibold mb-2">Reminder History</h1>
      <div className="divide-y divide-slate-200 dark:divide-slate-700">
        {logs.map(l => (
          <div key={l.id} className="py-2 flex justify-between text-sm">
            <div>{new Date(l.date).toLocaleString()}</div>
            <div className={l.action === 'taken' ? 'text-green-600' : 'text-red-500'}>{l.action}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

