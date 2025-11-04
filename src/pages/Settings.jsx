import React, { useEffect, useState } from 'react'
import api from '../services/api.js'
import { toast } from 'react-toastify'

export default function Settings() {
  const [settings, setSettings] = useState({ notify_sms: false, notify_push: true, notify_email: false, preferred_language: 'en', voice_enabled: true })

  useEffect(() => {
    // Placeholder: In a full app, fetch user settings from backend
  }, [])

  function speak(text, lang) {
    if (!('speechSynthesis' in window)) return
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = lang === 'hi' ? 'hi-IN' : 'en-US'
    utter.pitch = 1
    utter.rate = 1
    const voices = speechSynthesis.getVoices()
    const preferred = voices.find(v => (lang==='hi'?/hi-IN/:/en-US/).test(v.lang) && v.name.toLowerCase().includes('female')) || voices[0]
    if (preferred) utter.voice = preferred
    window.speechSynthesis.speak(utter)
  }

  function testVoice() {
    if (!settings.voice_enabled) return toast.info('Enable voice alerts first')
    speak(settings.preferred_language==='hi' ? 'दवाई लेने का समय हो गया है' : 'Time to take your medicine.', settings.preferred_language)
  }

  function onSave() {
    toast.success('Settings saved')
  }

  return (
    <div className="card space-y-3">
      <h1 className="text-xl font-semibold">Settings</h1>
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={settings.notify_sms} onChange={e=>setSettings(s=>({...s, notify_sms: e.target.checked}))} /> SMS
      </div>
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={settings.notify_push} onChange={e=>setSettings(s=>({...s, notify_push: e.target.checked}))} /> Push Notifications
      </div>
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={settings.notify_email} onChange={e=>setSettings(s=>({...s, notify_email: e.target.checked}))} /> Email
      </div>
      <div>
        <label className="label">Preferred language for voice</label>
        <select className="input" value={settings.preferred_language} onChange={e=>setSettings(s=>({...s, preferred_language: e.target.value}))}>
          <option value="en">English</option>
          <option value="hi">Hindi</option>
        </select>
      </div>
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={settings.voice_enabled} onChange={e=>setSettings(s=>({...s, voice_enabled: e.target.checked}))} /> Voice alerts
        <button className="btn" onClick={testVoice}>Test Voice</button>
      </div>
      <button className="btn" onClick={onSave}>Save</button>
    </div>
  )
}

