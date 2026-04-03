import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'

const CheckIcon = () => (
  <svg className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

const packages = [
  {
    title: 'Interior Detail',
    href: '/services/interior-detailing',
    popular: false,
    icon: (
      <svg className="w-5 h-5" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="2" /><path strokeLinecap="round" strokeLinejoin="round" d="M9 9h6M9 13h6M9 17h4"/>
      </svg>
    ),
    items: ['Complete Interior Vacuum & Deep Clean','Dashboard & Surface Disinfection','Window & Mirror Cleaning','Interior Dust & Allergen Removal','Stain & Odor Elimination'],
  },
  {
    title: 'Exterior Detail',
    href: '/services/exterior-detailing',
    popular: true,
    icon: (
      <svg className="w-5 h-5" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10"/><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3"/>
      </svg>
    ),
    items: ['Hand Wash & Foam Bath Treatment','Paint Protection & Spray Wax','Tire & Wheel Deep Detailing','Door Jamb & Glass Cleaning','UV Protection Application'],
  },
  {
    title: 'Ceramic Coating',
    href: '/services/ceramic-coating',
    popular: false,
    icon: (
      <svg className="w-5 h-5" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
    items: ['Professional Ceramic Coating Application','Hydrophobic UV & Chemical Resistance','Paint Correction Prep','2–5+ Year Protection Longevity','Enhanced Gloss & Depth'],
  },
]

export default function Services() {
  const ref = useReveal()

  return (
    <section id="services" ref={ref} className="reveal py-20" style={{ background: '#0d1b2e' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: '#2563EB', fontFamily: 'Barlow Condensed, sans-serif' }}>What We Offer</p>
          <h2 className="uppercase leading-none mb-3" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,3.75rem)', color: '#ffffff' }}>
            Our Detailing <span style={{ color: '#2563EB' }}>Packages</span>
          </h2>
          <div className="section-line mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map(pkg => (
            <div key={pkg.title} className="card-hover relative flex flex-col rounded-2xl overflow-hidden border"
              style={{
                background: 'rgba(255,255,255,0.04)',
                borderColor: 'rgba(255,255,255,0.08)',
                borderTop: pkg.popular ? '3px solid #2563EB' : '3px solid #C9A84C',
                boxShadow: pkg.popular ? '0 8px 40px rgba(37,99,235,0.12)' : '0 2px 20px rgba(27,42,74,0.06)',
              }}>
              {pkg.popular && (
                <div className="popular-badge text-white text-xs font-black tracking-widest uppercase text-center py-2 px-4" style={{ fontWeight: 900 }}>
                  ★ Most Popular
                </div>
              )}
              <div className="p-7 flex-1">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'rgba(37,99,235,0.12)', border: '1.5px solid rgba(37,99,235,0.3)' }}>
                    {pkg.icon}
                  </div>
                  <h3 className="font-black text-2xl" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, color: '#ffffff' }}>{pkg.title}</h3>
                </div>
                <ul className="space-y-3">
                  {pkg.items.map(item => (
                    <li key={item} className="flex items-start gap-3 text-gray-400 text-sm">
                      <CheckIcon />{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-7 pb-7 flex flex-col gap-2">
                <Link to="/contact" className="btn-primary block text-center py-3 rounded-lg text-white font-black tracking-widest uppercase text-sm w-full"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>
                  Get a Quote
                </Link>
                <Link to={pkg.href} className="block text-center py-2 text-sm font-medium transition-colors hover:underline" style={{ color: '#2563EB' }}>
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
