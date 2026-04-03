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

const services = [
  { title: 'Full Vacuum & Steam Cleaning', desc: 'Every surface in your vehicle — seats, carpets, floor mats, trunk, headliner, door pockets — is thoroughly vacuumed and steam-cleaned to remove embedded dirt, allergens, and contaminants. Steam cleaning reaches into fibers and crevices that a vacuum alone cannot access.' },
  { title: 'Leather Conditioning', desc: 'San Diego heat and UV exposure dries and cracks leather seats over time. We apply professional leather conditioner that restores suppleness, prevents cracking, and provides UV protection. Seats are cleaned first with a pH-balanced leather cleaner before conditioning.' },
  { title: 'Fabric Shampooing & Stain Removal', desc: 'Fabric seats and carpets are shampooed with an extraction machine that penetrates fibers and removes stains, food spills, and odors. We treat pet hair, smoke smell, and all common stains including coffee, grease, and juice.' },
  { title: 'Dashboard & Console Detailing', desc: 'Every surface of the dashboard, center console, steering wheel, door panels, and trim is cleaned with appropriate detailer for the material. Vents are cleaned with detailing brushes to remove accumulated dust. Screens and touchscreens are cleaned with anti-static microfiber.' },
  { title: 'Odor Elimination', desc: 'Stubborn odors from pets, smoke, food, or mildew are neutralized — not masked. We use professional-grade odor eliminators that break down odor molecules at the source. For severe cases, we use an ozone treatment to completely deodorize the cabin.' },
  { title: 'Headliner & Door Sill Cleaning', desc: 'The headliner collects dust, hair, and odors that are difficult to remove without the right technique. We spot-clean and treat headliners carefully to avoid watermarks. Door jambs and sills — the often-overlooked entry points — are thoroughly cleaned and dressed.' },
  { title: 'Window & Mirror Cleaning', desc: 'All interior glass surfaces are cleaned streak-free including the windshield, rear window, and side mirrors. Interior windows are often foggier and greasier than exterior glass due to off-gassing vinyl and human contact.' },
  { title: 'Sanitization Treatment', desc: 'Post-cleaning, we apply an antibacterial sanitization spray to all high-touch surfaces — steering wheel, shifter, door handles, infotainment controls. This is especially important for San Diego\'s warm climate where bacteria thrives.' },
]

const neighborhoods = [
  'Downtown San Diego','Hillcrest','North Park','South Park','Mission Hills',
  'University Heights','Kensington','Normal Heights','City Heights',
  'Chula Vista','National City','Bonita','Spring Valley',
  'Carlsbad','Oceanside','Vista','San Marcos','Escondido',
  'Rancho Bernardo','Poway','Mira Mesa','Sorrento Valley',
  'Kearny Mesa','Mission Valley','Linda Vista',
]

export default function InteriorDetailing() {
  return (
    <>
      <SEO
        title="Interior Car Detailing San Diego | Deep Clean Mobile Service | SwiftShine"
        description="Professional interior car detailing in San Diego. Deep clean, leather conditioning, stain & odor removal. Mobile service — we come to you anywhere in San Diego County."
        canonical="https://swiftshinedetailing.com/services/interior-detailing"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: '#1B2A4A' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(37,99,235,0.22) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-6" style={{ background: 'rgba(201,168,76,0.1)', borderColor: 'rgba(201,168,76,0.35)' }}>
            <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: '#C9A84C' }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#C9A84C', fontFamily: 'Barlow Condensed, sans-serif' }}>Interior Detailing</span>
          </div>
          <h1 className="text-white uppercase leading-none mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.8rem,8vw,5.5rem)' }}>
            Deep Interior Detailing —<br /><span style={{ color: '#C9A84C' }}>Restore Your Cabin to Showroom</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Professional mobile interior car detailing serving all of San Diego County. Pet hair, stains, odors, sand — we eliminate it all. No drop-off required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary px-8 py-4 rounded-lg text-white font-black text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}>
              Book Now
            </Link>
            <a href={PHONE_TEL} className="btn-outline-white px-8 py-4 rounded-lg font-bold text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>
              {PHONE}
            </a>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C 40%, transparent)' }} />
      </section>

      {/* Intro */}
      <SectionReveal className="py-16" style={{ background: '#0d1b2e' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="uppercase leading-tight mb-5" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,2.8rem)', color: '#ffffff' }}>
            Why San Diego Cars Need <span style={{ color: '#2563EB' }}>Professional Interior Detailing</span>
          </h2>
          <div className="space-y-4 text-gray-400 leading-relaxed">
            <p>San Diego's lifestyle is the envy of the world — beaches, outdoor activities, family adventures, surf trips. But all of that activity means your vehicle's interior takes a beating. Beach sand is one of the most abrasive contaminants that can enter a vehicle, working its way into seat fabric, carpet fibers, and crevices where ordinary vacuuming cannot reach. Over time, embedded sand acts like sandpaper on your seat fabric and carpet, accelerating wear.</p>
            <p>Beyond sand, San Diego's warm, sunny climate creates interior conditions that accelerate deterioration. Heat causes off-gassing from dashboard materials that leaves a greasy film on windows. UV rays penetrating through glass age and crack leather and vinyl surfaces. Mold and mildew can develop in humid coastal air if moisture is not properly managed.</p>
            <p>Families with children or pets face additional challenges. Pet hair embeds deeply into seat fabric and carpet. Child seat residue, food spills, and juice stains become increasingly difficult to remove the longer they sit. Professional interior detailing by SwiftShine uses extraction machines, steam cleaners, and professional-grade cleaners that reach where consumer products cannot.</p>
            <p>Our mobile interior detailing service eliminates the hassle entirely — we come to your home in Chula Vista, your office in Downtown San Diego, your driveway in Carlsbad or Hillcrest, wherever is most convenient. We bring our own water, power, and all equipment.</p>
          </div>
        </div>
      </SectionReveal>

      {/* Services Grid */}
      <SectionReveal className="py-16" style={{ background: '#0f2035' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="uppercase leading-none" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)', color: '#ffffff' }}>
              Complete <span style={{ color: '#2563EB' }}>Interior Services</span>
            </h2>
            <div className="section-line mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map(s => (
              <div key={s.title} className="p-6 rounded-2xl border card-hover" style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)' }}>
                <div className="flex items-start gap-3 mb-3">
                  <CheckIcon />
                  <h3 className="font-bold" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, color: '#ffffff', fontSize: '1.1rem' }}>{s.title}</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed pl-8">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Common Problems */}
      <SectionReveal className="py-14" style={{ background: '#0d1b2e' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="uppercase leading-tight mb-8" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,2.8rem)', color: '#ffffff' }}>
            We Handle San Diego's <span style={{ color: '#2563EB' }}>Toughest Interior Problems</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { p: 'Beach Sand', d: 'We extract fine coastal sand from every carpet fiber, seat crevice, and floor mat using professional extraction equipment.' },
              { p: 'Pet Hair', d: 'Specialized rubber tools and lint rollers combined with thorough vacuuming remove embedded pet hair even from deeply textured fabric.' },
              { p: 'Smoke Odor', d: 'Ozone treatment and deep fabric cleaning neutralize smoke odor at the molecular level — not just masking it temporarily.' },
              { p: 'Mold & Mildew', d: 'Coastal humidity from Pacific Beach to Coronado promotes mold growth. We treat and eliminate mold with antimicrobial cleaning agents.' },
              { p: 'Leather Cracking', d: 'San Diego sun dries leather fast. We clean, condition, and protect leather to prevent future cracking and restore existing dryness.' },
              { p: 'Food & Drink Stains', d: 'Enzyme-based stain removers break down food proteins and tannins, followed by hot water extraction for complete removal.' },
            ].map(item => (
              <div key={item.p} className="flex gap-4 p-5 rounded-xl border" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <div className="w-2 h-2 rounded-full flex-shrink-0 mt-2" style={{ background: '#2563EB' }} />
                <div>
                  <p className="font-bold mb-1" style={{ color: '#ffffff', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>{item.p}</p>
                  <p className="text-gray-400 text-sm">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Areas + CTA */}
      <SectionReveal className="py-16" style={{ background: '#1B2A4A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="uppercase text-white leading-none mb-8" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Serving These <span style={{ color: '#C9A84C' }}>San Diego Neighborhoods</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {neighborhoods.map(n => (
              <span key={n} className="text-sm px-3 py-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.08)', color: '#E8ECF1', border: '1px solid rgba(255,255,255,0.12)' }}>
                {n}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gold px-8 py-4 rounded-lg text-white font-black text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}>
              Book Interior Detail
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
