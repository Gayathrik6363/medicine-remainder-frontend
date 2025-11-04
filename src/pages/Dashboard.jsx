import React, { useEffect, useMemo, useState } from 'react'
import api from '../services/api.js'
import { toast } from 'react-toastify'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import jsPDF from 'jspdf'

function Gauge({ value }) {
  const pct = Math.round(value * 100)
  return (
    <div className="card">
      <div className="text-sm text-slate-500">Miss probability</div>
      <div className="text-3xl font-bold">{pct}%</div>
      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded">
        <div className="h-2 bg-red-500 rounded" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [report, setReport] = useState(null)
  const [today, setToday] = useState([])

  useEffect(() => {
    (async () => {
      try {
        const [r, t] = await Promise.all([
          api.get('/api/analytics/report'),
          api.get('/api/reminder/today')
        ])
        setReport(r.data)
        setToday(t.data)
      } catch (e) { toast.error('Failed to load dashboard') }
    })()
  }, [])

  const nextReminder = useMemo(() => {
    if (!today?.length) return null
    const now = Date.now()
    const upcoming = today.map(r => ({...r, ts: new Date(r.time).getTime()})).filter(r => r.ts >= now).sort((a,b)=>a.ts-b.ts)[0]
    return upcoming
  }, [today])

  function downloadPDF() {
    if (!report) return
    const doc = new jsPDF()
    doc.text('Adherence Report', 10, 10)
    doc.text(`Adherence: ${report.adherence}%`, 10, 20)
    doc.text(`Taken: ${report.taken} / ${report.total}`, 10, 30)
    report.insights.forEach((i, idx) => doc.text(`- ${i}`, 10, 40 + idx * 10))
    doc.save('adherence_report.pdf')
  }

  async function emailReport() {
    try {
      await api.post('/api/analytics/report')
      toast.info('Report generated. Check your email if email notifications are enabled.')
    } catch (e) { toast.error('Could not email report') }
  }

  const lineData = useMemo(() => {
    if (!report?.byDay) return []
    return Object.entries(report.byDay).map(([date, v]) => ({ date: date.slice(5), taken: v.taken, missed: v.missed }))
  }, [report])

  const pieData = useMemo(() => {
    if (!report?.medicineWise) return []
    return report.medicineWise.map(m => ({ name: m.name, value: m.taken }))
  }, [report])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="card space-y-2">
        <div className="text-lg font-semibold">Overview</div>
        <div>Adherence: <span className="font-semibold">{report?.adherence ?? 0}%</span></div>
        <div className="text-sm text-slate-500">{report?.insights?.join(' ')}&nbsp;</div>
        {nextReminder && (
          <div className="mt-2 p-3 bg-blue-50 dark:bg-blue-900/30 rounded">
            Next reminder: <span className="font-semibold">{new Date(nextReminder.time).toLocaleTimeString()}</span> — {nextReminder.Medicine?.name}
          </div>
        )}
        <div className="flex gap-2">
          <button className="btn" onClick={downloadPDF}>Download Report</button>
          <button className="btn" onClick={emailReport}>Email Report</button>
        </div>
      </div>
      <Gauge value={report?.predictor || 0} />
      <div className="card h-64">
        <div className="text-sm mb-2">Weekly adherence trend</div>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lineData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="taken" stroke="#22c55e" />
            <Line type="monotone" dataKey="missed" stroke="#ef4444" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="card h-64">
        <div className="text-sm mb-2">Medicine-wise adherence</div>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" label>
              {pieData.map((_, idx) => (
                <Cell key={idx} fill={["#3b82f6", "#10b981", "#f59e0b", "#ef4444"][idx % 4]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

