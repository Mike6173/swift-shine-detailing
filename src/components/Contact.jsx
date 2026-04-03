import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000'
const PHONE = '(619) 592-9088'
const PHONE_TEL = 'tel:+16195929088'

export default function Contact() {
  const ref = useReveal()
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [status, setStatus] = useState(null)

  const update = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    setStatus('loading')
    try {
      await axios.post(`${API}/api/bookings`, form)
      setStatus('success')
      setForm({ name: '', email: '', phone: '', service: '', message: '' })
      setTimeout(() => setStatus(null), 6000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus(null), 5000)
    }
  }

  return (
    <section id="contact" ref={ref} className="reveal py-20" style={{ background: '#0d1b2e', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

          {/* Left */}
          <div className="lg:w-2/5">
            <p className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: '#2563EB', fontFamily: 'Barlow Condensed, sans-serif' }}>Book a Detail</p>
            <h2 className="uppercase leading-none mb-6" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.4rem,5vw,4rem)', color: '#ffffff' }}>
              Ready for a<br /><span style={{ color: '#2563EB' }}>Spotless Ride?</span>
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">We come to you anywhere in San Diego County. Fill out the form and we'll respond within the hour.</p>

            {/* Phone CTA */}
            <a href={PHONE_TEL} className="flex items-center gap-3 p-5 rounded-2xl border mb-5 hover:border-blue-cta transition-colors group" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(37,99,235,0.12)', border: '1.5px solid rgba(37,99,235,0.3)' }}>
                <svg className="w-5 h-5" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-0.5">Call or Text for a Free Quote</p>
                <p className="font-bold text-lg" style={{ color: '#ffffff' }}>{PHONE}</p>
              </div>
            </a>

            {/* Hours */}
            <div className="p-5 rounded-2xl border" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
              <h4 className="font-bold text-base mb-3 flex items-center gap-2" style={{ color: '#ffffff', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>
                <svg className="w-4 h-4" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                Business Hours
              </h4>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Monday – Sunday</span>
                <span className="font-semibold" style={{ color: '#E8ECF1' }}>7:00 AM – 5:00 PM</span>
              </div>
              <p className="text-xs text-gray-400 mt-2">Serving all of San Diego County</p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:w-3/5 w-full">
            <form onSubmit={submit} className="rounded-2xl border p-8 space-y-5" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Full Name</label>
                  <input name="name" value={form.name} onChange={update} required placeholder="John Smith" className="form-field" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Email</label>
                  <input name="email" type="email" value={form.email} onChange={update} required placeholder="john@example.com" className="form-field" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Phone</label>
                  <input name="phone" type="tel" value={form.phone} onChange={update} placeholder="(619) 000-0000" className="form-field" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Service Type</label>
                  <select name="service" value={form.service} onChange={update} required className="form-field" style={{ appearance: 'none', cursor: 'pointer' }}>
                    <option value="">Select a service…</option>
                    <option value="interior">Interior Detail</option>
                    <option value="exterior">Exterior Detail</option>
                    <option value="ceramic">Ceramic Coating</option>
                    <option value="full">Full Detail Package</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Message</label>
                <textarea name="message" rows={4} value={form.message} onChange={update}
                  placeholder="Tell us about your vehicle, preferred date/time, or any special requests…"
                  className="form-field resize-none" />
              </div>
              <button type="submit" disabled={status === 'loading'}
                className="btn-primary w-full py-4 rounded-lg text-white font-black text-lg tracking-widest uppercase"
                style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, opacity: status === 'loading' ? 0.7 : 1 }}>
                {status === 'loading' ? 'Sending…' : 'Send Request'}
              </button>
              {status === 'success' && <p className="text-center text-sm text-green-400">Your request was sent! We'll be in touch shortly.</p>}
              {status === 'error'   && <p className="text-center text-sm text-red-500">Something went wrong. Please call us at {PHONE}.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
