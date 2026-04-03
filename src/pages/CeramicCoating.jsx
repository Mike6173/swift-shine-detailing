import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useReveal } from '../hooks/useReveal'

const PHONE = '(619) 592-9088'
const PHONE_TEL = 'tel:+16195929088'

function SectionReveal({ children, className, style }) {
  const ref = useReveal()
  return <section ref={ref} className={`reveal ${className || ''}`} style={style}>{children}</section>
}

const CheckIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

const benefits = [
  { title: 'Hydrophobic Water Repulsion', desc: 'Ceramic coating creates an ultra-slick surface that causes water to bead and roll off, carrying dirt with it. Your vehicle stays cleaner longer and is easier to wash between details.' },
  { title: 'UV Radiation Protection', desc: 'San Diego receives over 266 days of sunshine annually. UV rays break down clear coat, causing paint oxidation and color fade. Ceramic coating absorbs UV radiation and dramatically slows this degradation process.' },
  { title: 'Chemical Resistance', desc: 'Bird droppings, tree sap, acid rain, and road contaminants are chemically aggressive. A professional ceramic coating creates a chemically resistant barrier that prevents these substances from etching into your paint.' },
  { title: 'Salt Air & Coastal Corrosion Defense', desc: 'Vehicles in La Jolla, Pacific Beach, Coronado, Encinitas, and Carlsbad are constantly exposed to salt-laden ocean air. Ceramic coating seals every pore in the clear coat, drastically reducing the penetration rate of corrosive salt deposits.' },
  { title: 'Enhanced Gloss & Depth', desc: 'Professionally applied ceramic coating enhances the wet-look gloss of your paint to levels beyond what wax can achieve. The coating amplifies depth and clarity, making your vehicle\'s color look richer and more vibrant.' },
  { title: 'Long-Term Cost Savings', desc: 'A quality ceramic coating lasts 2–5+ years with proper maintenance. Compared to waxing every 2–3 months, ceramic coating provides superior protection at a lower long-term cost per year of protection.' },
]

const process = [
  { num: '01', title: 'Initial Inspection', desc: 'We assess your vehicle\'s paint condition, noting existing swirl marks, scratches, water spots, and oxidation. This determines the level of paint correction required before coating application.' },
  { num: '02', title: 'Wash & Decontamination', desc: 'A thorough two-stage decontamination — chemical iron remover followed by clay bar treatment — removes all bonded surface contaminants. Any coating applied over contaminated paint would seal the contaminants in place permanently.' },
  { num: '03', title: 'Paint Correction', desc: 'Using a dual-action polisher and professional compounds, we correct paint defects including swirl marks, scratches, water spots, and oxidation. Paint correction is non-negotiable before coating — it ensures the coating enhances perfect paint, not defective paint.' },
  { num: '04', title: 'Panel Wipe & IPA Prep', desc: 'All panels are wiped with an isopropyl alcohol (IPA) solution to remove any polishing oils, residue, and fingerprints. This final prep step ensures the coating bonds directly to the bare clear coat surface.' },
  { num: '05', title: 'Ceramic Coating Application', desc: 'Working panel by panel in controlled lighting, our technician applies the ceramic coating using specialized applicator pads, ensuring complete, even coverage. Each panel is leveled and buffed before the coating cures.' },
  { num: '06', title: 'Cure & Final Inspection', desc: 'The coating requires controlled curing time. We perform a final inspection under LED lighting to verify complete, uniform coverage and address any high spots. We provide maintenance instructions to maximize the coating\'s longevity.' },
]

export default function CeramicCoating() {
  return (
    <>
      <SEO
        title="Ceramic Coating San Diego | Professional Paint Protection | SwiftShine"
        description="Professional ceramic coating in San Diego. UV protection, hydrophobic finish, 2–5 year protection. Mobile service — we coat your car at your home or office."
        canonical="https://swiftshinedetailing.com/services/ceramic-coating"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: '#1B2A4A' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(37,99,235,0.22) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-6" style={{ background: 'rgba(201,168,76,0.1)', borderColor: 'rgba(201,168,76,0.35)' }}>
            <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: '#C9A84C' }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#C9A84C', fontFamily: 'Barlow Condensed, sans-serif' }}>Ceramic Coating</span>
          </div>
          <h1 className="text-white uppercase leading-none mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.6rem,7vw,5rem)' }}>
            Professional Ceramic Coating —<br /><span style={{ color: '#C9A84C' }}>Long-Lasting Paint Protection</span><br />in San Diego
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            The ultimate paint protection for San Diego's sun, salt air, and coastal environment. Years of protection in a single mobile service visit.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary px-8 py-4 rounded-lg text-white font-black text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}>
              Get a Quote
            </Link>
            <a href={PHONE_TEL} className="btn-outline-white px-8 py-4 rounded-lg font-bold text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>
              {PHONE}
            </a>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C 40%, transparent)' }} />
      </section>

      {/* What is it */}
      <SectionReveal className="py-16" style={{ background: '#0d1b2e' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="uppercase leading-tight mb-5" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,2.8rem)', color: '#ffffff' }}>
            What Is <span style={{ color: '#2563EB' }}>Ceramic Coating?</span>
          </h2>
          <div className="space-y-4 text-gray-400 leading-relaxed">
            <p>Ceramic coating is a liquid polymer that chemically bonds to your vehicle's clear coat, creating a semi-permanent, nano-scale protective layer that cannot be removed by washing or light abrasion. Unlike wax or paint sealants — which sit on top of the clear coat and wash away over months — ceramic coating integrates with the clear coat at a molecular level, dramatically increasing surface hardness and providing lasting protection.</p>
            <p>The primary active ingredient in professional-grade ceramic coatings is Silicon Dioxide (SiO₂), sometimes combined with Titanium Dioxide (TiO₂). These compounds form an exceptionally hard, smooth, and chemically inert surface that resists environmental damage far more effectively than any traditional wax or sealant product.</p>
            <p>At SwiftShine, we use professional-grade ceramic coatings — the same formulations used by detail shops and dealerships across San Diego and nationwide. Consumer-grade ceramic coatings sold at auto parts stores cannot match the bond strength, hardness rating, or longevity of true professional coatings. Our experienced technicians apply the coating correctly — which is critically important, as improper application traps high spots and streaks that are very difficult to remove after curing.</p>
            <p>For San Diego vehicle owners — particularly those in coastal communities like Pacific Beach, Encinitas, Coronado, and Del Mar — ceramic coating is the single most effective investment you can make in your vehicle's long-term appearance and paint integrity.</p>
          </div>
        </div>
      </SectionReveal>

      {/* Benefits */}
      <SectionReveal className="py-16" style={{ background: '#0f2035' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="uppercase leading-none" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)', color: '#ffffff' }}>
              Benefits of <span style={{ color: '#2563EB' }}>Ceramic Coating</span>
            </h2>
            <div className="section-line mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map(b => (
              <div key={b.title} className="p-6 rounded-2xl border card-hover" style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)', borderTop: '3px solid #2563EB' }}>
                <h3 className="font-bold mb-3" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, color: '#ffffff', fontSize: '1.1rem' }}>{b.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Pro vs DIY */}
      <SectionReveal className="py-14" style={{ background: '#0d1b2e' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="uppercase leading-tight mb-5" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,2.8rem)', color: '#ffffff' }}>
            Professional vs. <span style={{ color: '#2563EB' }}>DIY Ceramic Coating</span>
          </h2>
          <p className="text-gray-400 leading-relaxed mb-6">Many vehicle owners attempt DIY ceramic coating using consumer kits from auto parts stores. While consumer coatings are marketed as professional-grade, there are significant differences that affect real-world performance and longevity.</p>
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {[
              { label: 'Professional Grade', items: ['9H+ hardness rating','2–5+ year durability','Proper paint correction first','Even coverage under correct lighting','Warranty-backed results'] },
              { label: 'Consumer DIY', items: ['Lower hardness rating','6–12 month durability','Often applied to defective paint','High spots common without training','No professional warranty'] },
            ].map(col => (
              <div key={col.label} className="p-6 rounded-2xl border" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <p className="font-bold mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, color: '#ffffff', fontSize: '1.1rem' }}>{col.label}</p>
                <ul className="space-y-2">
                  {col.items.map(i => (
                    <li key={i} className="flex items-start gap-2 text-gray-400 text-sm">
                      <CheckIcon />{i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-gray-400 leading-relaxed">SwiftShine's ceramic coating service includes thorough paint correction before application, ensuring your coating enhances perfect paint rather than locking in existing defects. We use professional-grade coatings with hardness ratings of 9H+ and verified 2–5 year longevity when maintained properly.</p>
        </div>
      </SectionReveal>

      {/* Process */}
      <SectionReveal className="py-16" style={{ background: '#0f2035' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="uppercase leading-none" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)', color: '#ffffff' }}>
              Our <span style={{ color: '#2563EB' }}>Application Process</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {process.map(step => (
              <div key={step.num} className="flex gap-5 p-6 rounded-2xl border card-hover" style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)' }}>
                <div className="flex-shrink-0 w-11 h-11 rounded-lg flex items-center justify-center font-black text-lg" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, background: '#1B2A4A', color: '#C9A84C' }}>
                  {step.num}
                </div>
                <div>
                  <h3 className="font-bold mb-1.5" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, color: '#ffffff' }}>{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Maintenance + CTA */}
      <SectionReveal className="py-14" style={{ background: '#1B2A4A' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="uppercase text-white leading-none mb-5" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Maintenance After <span style={{ color: '#C9A84C' }}>Ceramic Coating</span>
          </h2>
          <p className="text-gray-300 leading-relaxed mb-8">
            A ceramic coating is an investment that rewards proper care. Avoid automatic car washes with harsh brushes. Hand wash using pH-neutral shampoo monthly. Avoid parking under trees or bird-heavy areas without prompt cleaning. Schedule a maintenance detail every 6–12 months with SwiftShine to inspect and top-coat the coating as needed. With proper care, your coating will protect your San Diego vehicle's paint for years.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gold px-8 py-4 rounded-lg text-white font-black text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}>
              Get a Ceramic Coating Quote
            </Link>
            <a href={PHONE_TEL} className="btn-outline-white px-8 py-4 rounded-lg font-bold text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>
              Call {PHONE}
            </a>
          </div>
        </div>
      </SectionReveal>
    </>
  )
}
