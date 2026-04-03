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

const steps = [
  {
    num: '01',
    title: 'Pre-Wash Rinse & Snow Foam',
    desc: 'We begin every exterior detail with a thorough pre-rinse to remove loose dirt, followed by a thick snow foam treatment that clings to the paint surface, loosening contaminants, road grime, and salt residue before we ever touch the vehicle with a wash mitt. This step is critical — especially for San Diego vehicles exposed to coastal salt air and Pacific freeway dust.',
  },
  {
    num: '02',
    title: 'Two-Bucket Hand Wash',
    desc: 'Using the industry-standard two-bucket method, we hand wash every panel with premium pH-neutral shampoo and a soft microfiber wash mitt. This eliminates swirl marks caused by traditional sponge washing. We pay special attention to lower panels, rocker panels, and wheel arches where road grime accumulates.',
  },
  {
    num: '03',
    title: 'Clay Bar Decontamination',
    desc: 'Even after a thorough wash, paint surfaces harbor embedded contaminants invisible to the eye — industrial fallout, rail dust, brake dust, and tree sap. Our clay bar treatment gently pulls these bonded contaminants from the paint, leaving the surface smooth to the touch and perfectly prepared for polish or wax application.',
  },
  {
    num: '04',
    title: 'Paint Correction & Polish',
    desc: 'For vehicles showing light swirl marks, water spots, or oxidation from San Diego\'s intense UV exposure, we apply a paint correction polish using a dual-action polisher. This step removes light defects from the clear coat, restoring depth and gloss. San Diego sun is harsh — paint correction keeps your vehicle looking fresh and protects long-term resale value.',
  },
  {
    num: '05',
    title: 'Wax or Sealant Protection',
    desc: 'After the paint is properly prepared, we apply a carnauba wax or synthetic paint sealant to protect the surface from UV rays, water, bird droppings, and environmental contaminants. Coastal San Diego environments are particularly hard on automotive paint — salt air, sea spray, and intense sun accelerate oxidation. A quality wax or sealant layer significantly extends paint life.',
  },
  {
    num: '06',
    title: 'Wheel & Tire Deep Clean',
    desc: 'Brake dust is highly acidic and eats into wheel finish if left unchecked. We use dedicated wheel cleaner and detailing brushes to thoroughly clean every spoke, barrel, and lug nut. Tires are scrubbed clean and dressed with a non-greasy tire dressing that restores rich color and provides UV protection to prevent cracking and fading.',
  },
  {
    num: '07',
    title: 'Glass & Trim',
    desc: 'All exterior glass surfaces are cleaned streak-free using professional glass cleaner and waffle-weave microfiber towels. Door jambs and door sills — often overlooked at traditional car washes — are thoroughly cleaned and dressed. Exterior trim pieces receive a dedicated plastic restorer to prevent UV graying and cracking.',
  },
]

const serviceAreas = [
  'La Jolla','Pacific Beach','Del Mar','Encinitas','Carlsbad','Oceanside',
  'Coronado','Point Loma','Ocean Beach','Hillcrest','North Park',
  'Downtown San Diego','Mission Valley','Chula Vista','National City',
  'Rancho Bernardo','Poway','El Cajon','Santee','Escondido','San Marcos',
]

export default function ExteriorDetailing() {
  return (
    <>
      <SEO
        title="Professional Exterior Car Detailing in San Diego | SwiftShine"
        description="Premium mobile exterior car detailing in San Diego. Hand wash, clay bar, paint correction & UV protection. We come to you across all San Diego County."
        canonical="https://swiftshinedetailing.com/services/exterior-detailing"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: '#1B2A4A' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(37,99,235,0.25) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-6" style={{ background: 'rgba(201,168,76,0.1)', borderColor: 'rgba(201,168,76,0.35)' }}>
            <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: '#C9A84C' }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#C9A84C', fontFamily: 'Barlow Condensed, sans-serif' }}>Exterior Detailing</span>
          </div>
          <h1 className="text-white uppercase leading-none mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.8rem,8vw,5.5rem)' }}>
            Premium Exterior Detailing —<br /><span style={{ color: '#C9A84C' }}>San Diego's Mobile Experts</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Professional mobile exterior car detailing serving all of San Diego County. We come to your home or office — from La Jolla to Chula Vista, Del Mar to El Cajon.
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
          <p className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: '#2563EB', fontFamily: 'Barlow Condensed, sans-serif' }}>About This Service</p>
          <h2 className="uppercase leading-tight mb-5" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,2.8rem)', color: '#ffffff' }}>
            Why Exterior Detailing Matters <span style={{ color: '#2563EB' }}>in San Diego</span>
          </h2>
          <div className="prose prose-lg max-w-none text-gray-400 space-y-4">
            <p>San Diego is one of the best cities in the world to own a car — but it's also one of the toughest environments for your vehicle's exterior. The combination of intense UV radiation, coastal salt air, ocean spray, and fine sand from the beaches of Pacific Beach, Ocean Beach, and Coronado creates a uniquely challenging environment that breaks down paint, oxidizes clear coat, and damages unprotected surfaces faster than most inland climates.</p>
            <p>Professional exterior car detailing is far more than a basic car wash. Where a standard car wash removes surface-level dirt, professional mobile exterior detailing by SwiftShine performs a systematic, multi-stage process that cleans, decontaminates, corrects, and protects your paint at every level. The result is a vehicle that doesn't just look clean — it looks showroom-new, with paint that's genuinely protected against San Diego's demanding environment.</p>
            <p>Our mobile service means we bring every tool, product, and piece of equipment directly to your home, office, or any location throughout San Diego County. You don't lose half a day driving to a shop, waiting, and driving back. We work while you work, live your life, or simply relax at home.</p>
          </div>
        </div>
      </SectionReveal>

      {/* Process Steps */}
      <SectionReveal className="py-16" style={{ background: '#0f2035' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-sm font-bold tracking-widest uppercase mb-2" style={{ color: '#2563EB', fontFamily: 'Barlow Condensed, sans-serif' }}>Our Process</p>
            <h2 className="uppercase leading-none" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)', color: '#ffffff' }}>
              The <span style={{ color: '#2563EB' }}>7-Step</span> Exterior Detail
            </h2>
            <div className="section-line mx-auto mt-3" />
          </div>
          <div className="space-y-6">
            {steps.map(step => (
              <div key={step.num} className="flex gap-6 p-6 rounded-2xl border card-hover" style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)' }}>
                <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, background: '#1B2A4A', color: '#C9A84C' }}>
                  {step.num}
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, color: '#ffffff' }}>{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* San Diego Specific */}
      <SectionReveal className="py-16" style={{ background: '#0d1b2e' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="uppercase leading-tight mb-5" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,2.8rem)', color: '#ffffff' }}>
            Coastal San Diego's <span style={{ color: '#2563EB' }}>Paint Threats</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[
              { title: 'UV Radiation', desc: 'San Diego averages over 266 sunny days per year. Prolonged UV exposure breaks down clear coat, causes paint oxidation, and fades colors — particularly dark shades. Regular wax or sealant application is essential protection.' },
              { title: 'Salt Air & Coastal Corrosion', desc: 'Salt air from the Pacific Ocean is corrosive. Vehicles in La Jolla, Pacific Beach, Del Mar, Encinitas, Coronado, and Oceanside are especially exposed. Salt deposits must be regularly washed and the paint protected to prevent premature corrosion.' },
              { title: 'Beach Sand Abrasion', desc: 'Fine sand carried by coastal winds is one of the most common sources of micro-scratches on San Diego vehicles. Proper washing technique (not automated brush washes) and surface decontamination prevents abrasion from embedding into your clear coat.' },
              { title: 'Highway Contamination', desc: 'Driving the I-5, I-8, or 163 regularly? Industrial fallout, rail dust, and brake dust from heavy traffic accumulate on paint surfaces and begin etching immediately. Clay bar treatment removes these bonded contaminants before they cause permanent damage.' },
            ].map(item => (
              <div key={item.title} className="p-5 rounded-2xl border" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <h3 className="font-bold mb-2" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, color: '#ffffff', fontSize: '1.1rem' }}>{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-400 leading-relaxed">
            Whether you're parked near the beach in Coronado, commuting from Escondido, or parked outdoors in Mission Valley, your vehicle's paint is being constantly assaulted by San Diego's unique environment. A professional exterior detail every 4–6 weeks — combined with ceramic coating for long-term protection — is the most effective way to maintain your vehicle's appearance and value.
          </p>
        </div>
      </SectionReveal>

      {/* What's Included */}
      <SectionReveal className="py-16" style={{ background: '#1B2A4A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="uppercase text-white leading-none" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)' }}>
              What's <span style={{ color: '#C9A84C' }}>Included</span>
            </h2>
            <div className="w-14 h-0.5 mx-auto mt-3" style={{ background: '#C9A84C' }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              'Pre-Rinse & Snow Foam Treatment','Two-Bucket Hand Wash',
              'Clay Bar Paint Decontamination','Paint Polish (swirl removal)',
              'Carnauba Wax or Sealant','Wheel & Tire Deep Clean',
              'Tire Dressing Application','Door Jamb Cleaning & Dressing',
              'Exterior Glass Cleaning','Trim Restoration & Protection',
              'Rain-X Treatment (optional)','Final Inspection & Touch-Up',
            ].map(item => (
              <div key={item} className="flex items-center gap-3 p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <CheckIcon />
                <span className="text-gray-200 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Service Areas */}
      <SectionReveal className="py-16" style={{ background: '#0f2035' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="uppercase leading-none" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)', color: '#ffffff' }}>
              We Serve All of <span style={{ color: '#2563EB' }}>San Diego County</span>
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {serviceAreas.map(area => (
              <span key={area} className="text-sm px-3 py-1.5 rounded-full font-medium" style={{ background: 'rgba(255,255,255,0.08)', color: '#E8ECF1', border: '1px solid rgba(255,255,255,0.12)' }}>
                {area}
              </span>
            ))}
          </div>
          <div className="text-center">
            <p className="text-gray-400 mb-6">Don't see your neighborhood? We likely serve your area. Give us a call to confirm.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary px-8 py-4 rounded-lg text-white font-black text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}>
                Book Exterior Detail
              </Link>
              <a href={PHONE_TEL} className="btn-outline-navy px-8 py-4 rounded-lg font-black text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>
                Call {PHONE}
              </a>
            </div>
          </div>
        </div>
      </SectionReveal>
    </>
  )
}
