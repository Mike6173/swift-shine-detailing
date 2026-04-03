import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useReveal } from '../hooks/useReveal'

const PHONE = '(619) 592-9088'
const PHONE_TEL = 'tel:+16195929088'

function SectionReveal({ children, className, style }) {
  const ref = useReveal()
  return <section ref={ref} className={`reveal ${className || ''}`} style={style}>{children}</section>
}

const reasons = [
  {
    num: '01', title: 'We Come to You — Anywhere in San Diego County',
    desc: "Traditional detailing shops require you to drop off your vehicle, arrange alternate transportation, wait hours, then pick it up. That's a half-day or more lost. SwiftShine eliminates every step of that process. We bring our equipment, products, water supply, and power supply directly to your location — your home driveway in Encinitas, your office parking structure in Downtown San Diego, your apartment complex in Mission Valley. You don't leave. We handle everything."
  },
  {
    num: '02', title: 'Eco-Friendly Products — Safe for San Diego\'s Environment',
    desc: "We're committed to sustainability. All SwiftShine cleaning products are biodegradable, phosphate-free, and safe for use near San Diego's waterways, beaches, and storm drains. Our waterless and low-water wash techniques also conserve significantly more water than traditional car washes — important in Southern California where water conservation matters. You get a professional clean without environmental compromise."
  },
  {
    num: '03', title: 'Professional-Grade Equipment & Techniques',
    desc: "We invest in the same professional equipment used by top detail shops — dual-action polishers, professional extraction machines, steam cleaners, and industry-grade products. Every technique we use follows professional detailing standards. We don't use the same household-grade products and techniques sold to consumers. The difference in results is immediately visible."
  },
  {
    num: '04', title: 'Trained, Experienced, and Passionate',
    desc: "Our team details vehicles because we genuinely love it. SwiftShine was founded on passion for automotive care, and that passion shows in the results. We train on proper techniques, product chemistry, and material-specific care to ensure we never damage a vehicle. From $5,000 beaters to $150,000 luxury cars, we apply the same careful, thorough process."
  },
  {
    num: '05', title: 'Satisfaction Guaranteed',
    desc: "We stand behind our work. If you're not satisfied with any aspect of our service, we'll return and make it right — no questions, no hassle. Our track record of 5-star reviews across San Diego reflects a team that cares more about getting it right than getting it done fast."
  },
  {
    num: '06', title: 'Flexible Scheduling — 7 Days a Week',
    desc: "We operate Monday through Sunday, 7:00 AM to 5:00 PM, to accommodate San Diego's busy professional and family schedules. Weekend bookings, early morning slots, mid-day office appointments — we adapt to what works for you. Most traditional shops are closed weekends or book weeks out. We're available when you need us."
  },
]

const comparison = [
  { feature: 'Comes to your location', swift: true, carWash: false, shop: false },
  { feature: 'No drop-off required', swift: true, carWash: false, shop: false },
  { feature: 'Professional-grade products', swift: true, carWash: false, shop: true },
  { feature: 'Paint decontamination', swift: true, carWash: false, shop: true },
  { feature: 'Eco-friendly cleaning', swift: true, carWash: false, shop: false },
  { feature: 'Flexible 7-day scheduling', swift: true, carWash: true, shop: false },
  { feature: 'Interior extraction machine', swift: true, carWash: false, shop: true },
  { feature: 'Personalized attention', swift: true, carWash: false, shop: false },
]

const Tick = ({ yes }) => yes
  ? <svg className="w-5 h-5 mx-auto" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
  : <svg className="w-5 h-5 mx-auto text-gray-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>

export default function WhySwiftShine() {
  return (
    <>
      <SEO
        title="Why Choose SwiftShine? | Mobile Car Detailing San Diego"
        description="Why San Diego drivers choose SwiftShine for mobile car detailing. Mobile convenience, eco-friendly, professional-grade results. Serving all San Diego County."
        canonical="https://swiftshinedetailing.com/about/why-swiftshine"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20" style={{ background: '#1B2A4A' }}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-6" style={{ background: 'rgba(201,168,76,0.1)', borderColor: 'rgba(201,168,76,0.35)' }}>
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#C9A84C', fontFamily: 'Barlow Condensed, sans-serif' }}>Why Choose Us</span>
          </div>
          <h1 className="text-white uppercase leading-none mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.8rem,8vw,5rem)' }}>
            Why San Diego Chooses<br /><span style={{ color: '#C9A84C' }}>SwiftShine</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Mobile convenience. Professional results. Eco-friendly products. Honest pricing. Here's what sets SwiftShine apart from every other car detailing option in San Diego.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C 40%, transparent)' }} />
      </section>

      {/* Reasons */}
      <SectionReveal className="py-16" style={{ background: '#0d1b2e' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          {reasons.map(r => (
            <div key={r.num} className="flex gap-6 p-6 rounded-2xl border card-hover" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
              <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-black" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, background: '#1B2A4A', color: '#C9A84C', fontSize: '1.1rem' }}>
                {r.num}
              </div>
              <div>
                <h2 className="font-bold mb-3" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, color: '#ffffff', fontSize: '1.2rem' }}>{r.title}</h2>
                <p className="text-gray-400 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>

      {/* Comparison table */}
      <SectionReveal className="py-14" style={{ background: '#0f2035' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="uppercase leading-none" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)', color: '#ffffff' }}>
              SwiftShine vs. <span style={{ color: '#2563EB' }}>The Alternatives</span>
            </h2>
            <div className="section-line mx-auto mt-3" />
          </div>
          <div className="rounded-2xl border overflow-hidden" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            <div className="grid grid-cols-4 text-center py-3" style={{ background: '#1B2A4A' }}>
              <div className="text-left px-4 text-gray-300 text-sm font-semibold">Feature</div>
              <div className="text-white font-black text-sm" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}>SwiftShine</div>
              <div className="text-gray-400 text-sm">Car Wash</div>
              <div className="text-gray-400 text-sm">Detail Shop</div>
            </div>
            {comparison.map((row) => (
              <div key={row.feature} className="grid grid-cols-4 text-center py-3.5 items-center" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="text-left px-4 text-gray-300 text-sm">{row.feature}</div>
                <Tick yes={row.swift} />
                <Tick yes={row.carWash} />
                <Tick yes={row.shop} />
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* CTA */}
      <SectionReveal className="py-14" style={{ background: '#1B2A4A' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="uppercase text-white leading-none mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Experience the <span style={{ color: '#C9A84C' }}>SwiftShine Difference</span>
          </h2>
          <p className="text-gray-300 mb-8">Join hundreds of San Diego drivers who've upgraded to professional mobile detailing. Book today — we come to you.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gold px-8 py-4 rounded-lg text-white font-black text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}>
              Book Now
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
