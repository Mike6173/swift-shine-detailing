import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useReveal } from '../hooks/useReveal'

const PHONE = '(619) 592-9088'
const PHONE_TEL = 'tel:+16195929088'

function SectionReveal({ children, className, style }) {
  const ref = useReveal()
  return <section ref={ref} className={`reveal ${className || ''}`} style={style}>{children}</section>
}

const ValueIcon = ({ d }) => (
  <svg className="w-7 h-7" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
)

const values = [
  { icon: <ValueIcon d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />, title: 'Mobile Convenience', desc: 'We eliminate the inconvenience of traditional detailing. No appointments at distant shops, no waiting rooms. We come to your home or office on your schedule.' },
  { icon: <ValueIcon d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />, title: 'Eco-Conscious', desc: 'We use biodegradable, non-toxic cleaning products that are safe for your family, your pets, and the San Diego environment. Less waste, better results.' },
  { icon: <ValueIcon d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />, title: 'Quality First', desc: 'Every vehicle receives the same meticulous attention to detail, regardless of make, model, or condition. We don\'t cut corners — ever.' },
  { icon: <ValueIcon d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />, title: 'Trust & Transparency', desc: 'We communicate honestly about what your vehicle needs. No upselling, no surprises. Fair pricing, clear expectations, and results that speak for themselves.' },
]

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About SwiftShine Mobile Detailing | San Diego's Trusted Detail Team"
        description="Learn about SwiftShine — San Diego's premier mobile car detailing company. Our story, mission, values, and commitment to quality across all of San Diego County."
        canonical="https://swiftshinedetailing.com/about"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20" style={{ background: '#1B2A4A' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(37,99,235,0.2) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-6" style={{ background: 'rgba(201,168,76,0.1)', borderColor: 'rgba(201,168,76,0.35)' }}>
            <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: '#C9A84C' }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#C9A84C', fontFamily: 'Barlow Condensed, sans-serif' }}>About Us</span>
          </div>
          <h1 className="text-white uppercase leading-none mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.8rem,8vw,5rem)' }}>
            About SwiftShine —<br /><span style={{ color: '#C9A84C' }}>San Diego's Premier Mobile Detailer</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            A San Diego mobile car detailing company built on quality, convenience, and genuine care for every vehicle we touch.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C 40%, transparent)' }} />
      </section>

      {/* Story */}
      <SectionReveal className="py-16" style={{ background: '#0d1b2e' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="uppercase leading-tight mb-6" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,2.8rem)', color: '#ffffff' }}>
            Our <span style={{ color: '#2563EB' }}>Story</span>
          </h2>
          <div className="space-y-4 text-gray-400 leading-relaxed">
            <p>SwiftShine was founded in 2022 with a simple but powerful idea: San Diego car owners deserve professional-grade detailing that comes to them — not the other way around. We recognized that the biggest barrier to getting a vehicle properly detailed wasn't willingness or cost — it was time. Finding a shop, dropping off a car, arranging transportation, and picking it up again is an entire half-day commitment most people simply don't have.</p>
            <p>Our founder, Kaleb, started detailing cars out of a genuine passion for automotive care. Growing up around vehicles and developing meticulous habits early, he quickly realized that most car washes and entry-level detail shops weren't providing the level of care vehicles actually needed. He set out to build a service that combined the expertise of a professional detail shop with the convenience of coming directly to the customer.</p>
            <p>Starting in San Diego, SwiftShine quickly built a reputation for thorough, careful work and exceptional customer communication. Word spread through neighborhoods across San Diego County — from the beach communities of Pacific Beach and Ocean Beach to the suburbs of Chula Vista and Carlsbad — as satisfied customers referred friends and family.</p>
            <p>Today, SwiftShine serves all of San Diego County, bringing professional-grade detailing tools, equipment, and products to driveways, apartment complexes, office parking lots, and anywhere else our customers need us. Our commitment to quality, eco-friendly practices, and genuine customer care remains exactly what it was from day one.</p>
          </div>
        </div>
      </SectionReveal>

      {/* Mission */}
      <SectionReveal className="py-14" style={{ background: '#0f2035' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="uppercase leading-none mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,2.8rem)', color: '#ffffff' }}>Our Mission</h2>
          <div className="section-line mx-auto mb-6" />
          <p className="text-gray-400 text-xl leading-relaxed italic" style={{ borderLeft: '3px solid #2563EB', paddingLeft: '1.5rem', textAlign: 'left' }}>
            "To provide San Diego vehicle owners with honest, professional-grade mobile car detailing that protects their investment, respects their time, and exceeds their expectations — every single time."
          </p>
        </div>
      </SectionReveal>

      {/* Values */}
      <SectionReveal className="py-16" style={{ background: '#0d1b2e' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="uppercase leading-none" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)', color: '#ffffff' }}>
              Our <span style={{ color: '#2563EB' }}>Core Values</span>
            </h2>
            <div className="section-line mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {values.map(v => (
              <div key={v.title} className="p-6 rounded-2xl border text-center card-hover" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <div className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-4" style={{ background: 'rgba(37,99,235,0.12)', border: '1.5px solid rgba(37,99,235,0.3)' }}>{v.icon}</div>
                <h3 className="font-bold mb-2" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, color: '#ffffff', fontSize: '1.1rem' }}>{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Service Area + CTA */}
      <SectionReveal className="py-14" style={{ background: '#1B2A4A' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="uppercase text-white leading-none mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Serving All of <span style={{ color: '#C9A84C' }}>San Diego County</span>
          </h2>
          <p className="text-gray-300 mb-8 leading-relaxed">
            From the beach communities of La Jolla, Pacific Beach, and Coronado to the inland communities of El Cajon, Escondido, and San Marcos — SwiftShine serves every corner of San Diego County. Mobile auto detailing that comes to your home or office, wherever you are.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gold px-8 py-4 rounded-lg text-white font-black text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}>
              Book a Detail
            </Link>
            <a href={PHONE_TEL} className="btn-outline-white px-8 py-4 rounded-lg font-bold text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>
              {PHONE}
            </a>
          </div>
        </div>
      </SectionReveal>
    </>
  )
}
