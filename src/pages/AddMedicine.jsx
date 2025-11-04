import React, { useState } from 'react'
import api from '../services/api.js'
import { toast } from 'react-toastify'

export default function AddMedicine() {
  const [form, setForm] = useState({ name: '', dosage: '', frequency: ['08:00','20:00'], duration: 7, start_date: new Date().toISOString().slice(0,10), stock: 0, refill_threshold: 0 })

  function setField(key, val) { setForm({ ...form, [key]: val }) }
  function setTime(i, val) { const f = [...form.frequency]; f[i] = val; setForm({ ...form, frequency: f }) }
  function addTime() { setForm({ ...form, frequency: [...form.frequency, '12:00'] }) }
  function removeTime(i) { const f = form.frequency.filter((_,idx)=>idx!==i); setForm({ ...form, frequency: f }) }

  async function onSubmit(e) {
    e.preventDefault()
    try {
      const payload = { ...form, frequency: form.frequency.join(',') }
      const { data } = await api.post('/api/medicine', payload)
      toast.success('Medicine added')
      setForm({ name: '', dosage: '', frequency: ['08:00','20:00'], duration: 7, start_date: new Date().toISOString().slice(0,10), stock: 0, refill_threshold: 0 })
    } catch (e) { toast.error(e?.response?.data?.error || 'Failed to add') }
  }

  async function onOCR(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = async () => {
      try {
        const base64 = reader.result
        const { data } = await api.post('/api/upload/prescription-ocr', { imageBase64: base64 })
        const m = data.medicines?.[0]
        if (m) {
          setForm(f => ({ ...f, name: m.name || f.name, dosage: m.dosage || f.dosage, frequency: (m.frequency || '08:00,20:00').split(',').map(s=>s.trim()) }))
          toast.info('OCR filled the form. Please review and save.')
        } else {
          toast.warn('No medicine detected')
        }
      } catch (e) { toast.error('OCR failed') }
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="card space-y-4">
      <h1 className="text-xl font-semibold">Add Medicine</h1>
      <div>
        <label className="label">Upload prescription (optional)</label>
        <input type="file" accept="image/*" onChange={onOCR} />
      </div>
      <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Name</label>
          <input className="input" value={form.name} onChange={e=>setField('name', e.target.value)} />
        </div>
        <div>
          <label className="label">Dosage</label>
          <input className="input" value={form.dosage} onChange={e=>setField('dosage', e.target.value)} />
        </div>
        <div className="md:col-span-2">
          <label className="label">Times per day</label>
          <div className="space-y-2">
            {form.frequency.map((t,i)=> (
              <div key={i} className="flex gap-2">
                <input className="input" value={t} onChange={e=>setTime(i, e.target.value)} />
                <button type="button" className="btn" onClick={()=>removeTime(i)}>Remove</button>
              </div>
            ))}
            <button type="button" className="btn" onClick={addTime}>Add Time</button>
          </div>
        </div>
        <div>
          <label className="label">Duration (days)</label>
          <input type="number" className="input" value={form.duration} onChange={e=>setField('duration', Number(e.target.value))} />
        </div>
        <div>
          <label className="label">Start Date</label>
          <input type="date" className="input" value={form.start_date} onChange={e=>setField('start_date', e.target.value)} />
        </div>
        <div>
          <label className="label">Stock</label>
          <input type="number" className="input" value={form.stock} onChange={e=>setField('stock', Number(e.target.value))} />
        </div>
        <div>
          <label className="label">Refill Threshold</label>
          <input type="number" className="input" value={form.refill_threshold} onChange={e=>setField('refill_threshold', Number(e.target.value))} />
        </div>
        <div className="md:col-span-2">
          <button className="btn w-full">Save</button>
        </div>
      </form>
    </div>
  )
}

