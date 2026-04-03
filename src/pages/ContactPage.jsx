import { useState } from 'react'
import SEO from '../components/SEO'
import { useReveal } from '../hooks/useReveal'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000'
const PHONE = '(619) 592-9088'
const PHONE_TEL = 'tel:+16195929088'

function SectionReveal({ children, className, style }) {
  const ref = useReveal()
  return <section ref={ref} className={`reveal ${className || ''}`} style={style}>{children}</section>
}

const serviceAreas = [
  'La Jolla','Pacific Beach','Del Mar','Encinitas','Carlsbad','Oceanside',
  'Coronado','Point Loma','Ocean Beach','Hillcrest','North Park',
  'Downtown San Diego','Mission Valley','Kearny Mesa','Chula Vista',
  'National City','Bonita','Rancho Bernardo','Poway','El Cajon',
  'Santee','Escondido','San Marcos','Vista','Mira Mesa',
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', vehicle: '', service: '', message: '' })
  const [status, setStatus] = useState(null)

  const update = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    setStatus('loading')
    try {
      await axios.post(`${API}/api/bookings`, { ...form })
      setStatus('success')
      setForm({ name: '', email: '', phone: '', vehicle: '', service: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <SEO
        title="Contact SwiftShine | Book Mobile Car Detailing in San Diego"
        description="Contact SwiftShine to book mobile car detailing in San Diego. Call (619) 592-9088 or fill out our form. We serve all of San Diego County — we come to you."
        canonical="https://swiftshinedetailing.com/contact"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-16" style={{ background: '#1B2A4A' }}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-white uppercase leading-none mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.8rem,8vw,5rem)' }}>
            Get in Touch —<br /><span style={{ color: '#C9A84C' }}>Book Your San Diego Detail</span>
          </h1>
          <a href={PHONE_TEL} className="inline-flex items-center gap-3 btn-gold px-8 py-4 rounded-xl text-white font-black text-xl tracking-widest uppercase mt-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            Call or Text: {PHONE}
          </a>
          <p className="text-gray-400 text-sm mt-3">Call or text for a free quote · Mon–Sun 7 AM–5 PM</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C 40%, transparent)' }} />
      </section>

      {/* Form + Info */}
      <SectionReveal className="py-16" style={{ background: '#0d1b2e' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-start">

            {/* Form */}
            <div className="lg:w-3/5 w-full">
              <h2 className="uppercase leading-none mb-6" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,2.8rem)', color: '#ffffff' }}>
                Book a <span style={{ color: '#2563EB' }}>Detail Online</span>
              </h2>
              <form onSubmit={submit} className="rounded-2xl border p-8 space-y-5" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Full Name *</label>
                    <input name="name" value={form.name} onChange={update} required placeholder="John Smith" className="form-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Email *</label>
                    <input name="email" type="email" value={form.email} onChange={update} required placeholder="john@example.com" className="form-field" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Phone</label>
                    <input name="phone" type="tel" value={form.phone} onChange={update} placeholder="(619) 000-0000" className="form-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Vehicle Type</label>
                    <input name="vehicle" value={form.vehicle} onChange={update} placeholder="e.g. 2021 Toyota Camry" className="form-field" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Service Interested In *</label>
                  <select name="service" value={form.service} onChange={update} required className="form-field" style={{ appearance: 'none', cursor: 'pointer' }}>
                    <option value="">Select a service…</option>
                    <option value="interior">Interior Detail</option>
                    <option value="exterior">Exterior Detail</option>
                    <option value="ceramic">Ceramic Coating & Paint Protection</option>
                    <option value="full">Full Detail Package</option>
                    <option value="other">Other / Not Sure</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Message</label>
                  <textarea name="message" rows={4} value={form.message} onChange={update}
                    placeholder="Tell us your location, preferred date/time, any special requests…"
                    className="form-field resize-none" />
                </div>
                <button type="submit" disabled={status === 'loading'}
                  className="btn-primary w-full py-4 rounded-xl text-white font-black text-lg tracking-widest uppercase"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, opacity: status === 'loading' ? 0.7 : 1 }}>
                  {status === 'loading' ? 'Sending…' : 'Send Request'}
                </button>
                {status === 'success' && (
                  <div className="text-center p-4 rounded-xl" style={{ background: 'rgba(37,99,235,0.12)', border: '1px solid rgba(37,99,235,0.25)' }}>
                    <p className="font-semibold" style={{ color: '#2563EB' }}>Request sent! We'll be in touch shortly.</p>
                    <p className="text-gray-400 text-sm mt-1">Or call us at <a href={PHONE_TEL} className="font-semibold" style={{ color: '#ffffff' }}>{PHONE}</a> for a faster response.</p>
                  </div>
                )}
                {status === 'error' && <p className="text-center text-sm text-red-500">Something went wrong. Please call us at {PHONE}.</p>}
              </form>
            </div>

            {/* Info */}
            <div className="lg:w-2/5 space-y-5">
              <div>
                <h3 className="uppercase font-black mb-5" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: '1.5rem', color: '#ffffff' }}>Contact Info</h3>
              </div>

              {/* Phone */}
              <a href={PHONE_TEL} className="flex items-center gap-4 p-5 rounded-2xl border hover:border-blue-cta transition-colors group" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(37,99,235,0.12)', border: '1.5px solid rgba(37,99,235,0.3)' }}>
                  <svg className="w-5 h-5" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-0.5">Call or Text — Free Quote</p>
                  <p className="font-bold text-xl" style={{ color: '#ffffff', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}>{PHONE}</p>
                </div>
              </a>

              {/* Hours */}
              <div className="p-5 rounded-2xl border" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <h4 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#ffffff', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>
                  <svg className="w-4 h-4" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  Business Hours
                </h4>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Monday – Sunday</span>
                  <span className="font-semibold" style={{ color: '#E8ECF1' }}>7:00 AM – 5:00 PM</span>
                </div>
                <p className="text-xs text-gray-400">We come to you — no need to leave home</p>
              </div>

              {/* Service Areas */}
              <div className="p-5 rounded-2xl border" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <h4 className="font-bold mb-3" style={{ color: '#ffffff', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>San Diego Service Areas</h4>
                <div className="flex flex-wrap gap-1.5">
                  {serviceAreas.map(a => (
                    <span key={a} className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.08)', color: '#E8ECF1' }}>{a}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </>
  )
}
