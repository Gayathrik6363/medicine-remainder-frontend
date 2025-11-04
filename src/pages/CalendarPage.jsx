import React, { useEffect, useState } from 'react'
import api from '../services/api.js'

export default function CalendarPage() {
  const [today, setToday] = useState([])
  useEffect(() => { (async ()=>{
    const { data } = await api.get('/api/reminder/today'); setToday(data)
  })() }, [])

  return (
    <div className="card">
      <h1 className="text-xl font-semibold mb-2">Today's Schedule</h1>
      <div className="grid grid-cols-2 gap-2">
        {today.map(r => (
          <div key={r.id} className={`p-3 rounded border ${r.status==='taken'?'border-green-500':'border-slate-300'} ${r.status==='missed'?'border-red-500':''}`}>
            <div className="text-sm">{new Date(r.time).toLocaleTimeString()}</div>
            <div className="font-medium">{r.Medicine?.name}</div>
            <div className="text-xs opacity-70">{r.status}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

