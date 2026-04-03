import { useReveal } from '../hooks/useReveal'

const stats = [
  {
    icon: (
      <svg className="w-7 h-7" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
      </svg>
    ),
    title: 'Mobile Service',
    desc: 'We come directly to your location — home, office, or anywhere in San Diego County.',
  },
  {
    icon: (
      <svg className="w-7 h-7" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
      </svg>
    ),
    title: 'Eco-Friendly Products',
    desc: 'Biodegradable, professional-grade products safe for your family and the environment.',
  },
  {
    icon: (
      <svg className="w-7 h-7" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
      </svg>
    ),
    title: '5-Star Rated',
    desc: 'Trusted by hundreds of San Diego drivers with consistent 5-star reviews.',
  },
]

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" ref={ref} className="reveal py-16" style={{ background: '#0f2035', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {stats.map(s => (
            <div key={s.title} className="card-hover flex flex-col items-center text-center gap-4 p-8 rounded-2xl border" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(37,99,235,0.12)', border: '1.5px solid rgba(37,99,235,0.3)' }}>
                {s.icon}
              </div>
              <div>
                <p className="text-xl font-black mb-1" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, color: '#ffffff' }}>{s.title}</p>
                <p className="text-gray-400 text-sm">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gray-400 text-lg leading-relaxed">
            At <span className="font-semibold" style={{ color: '#E8ECF1' }}>SwiftShine</span>, we bring the detail shop to your driveway. We use eco-friendly products, professional-grade equipment, and take pride in every vehicle we touch. Whether it's a quick exterior freshen-up or a deep interior restore, we deliver showroom-quality results without you ever having to leave home.
          </p>
        </div>
      </div>
    </section>
  )
}
