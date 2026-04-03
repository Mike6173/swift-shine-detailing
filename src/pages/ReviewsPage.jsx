import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useReveal } from '../hooks/useReveal'

const PHONE = '(619) 592-9088'
const PHONE_TEL = 'tel:+16195929088'

function SectionReveal({ children, className, style }) {
  const ref = useReveal()
  return <section ref={ref} className={`reveal ${className || ''}`} style={style}>{children}</section>
}

const allReviews = [
  { name: 'Jessica Trotter',  rating: 5, location: 'San Diego, CA', text: 'Kaleb did an awesome job on my car! I have three kids and it was so dirty but he took the time to really get it back to where it deserves to be!', service: 'Interior Detail' },
  { name: 'Dana Plum',        rating: 5, location: 'Chula Vista, CA', text: 'Absolutely amazing young man. He did a great job on both our SUV and pickup truck. Very respectful and courteous. I highly recommend him.', service: 'Full Detail' },
  { name: 'Luxuria',          rating: 5, location: 'San Diego, CA', text: 'Scheduled 3 of my cars with Swift Shine and got the complete package on all. They left it spotless. Will definitely be using again.', service: 'Full Detail Package' },
  { name: 'Jayde Lincoln',    rating: 5, location: 'National City, CA', text: "Kaleb came two days to detail my car because of too much dog hair. I was okay with that because it meant I didn't have to do any of it! Thank you!", service: 'Interior Detail' },
  { name: 'Branden Hawkins',  rating: 5, location: 'San Diego, CA', text: 'Car was spotless in no time. Doing a great job at what they do and seems like they love it.', service: 'Exterior Detail' },
  { name: 'Marcus T.',        rating: 5, location: 'Carlsbad, CA', text: 'Incredible service. Booked same day and they showed up on time with all equipment. My Tesla Model 3 looked better than when I bought it. Very professional team.', service: 'Exterior Detail' },
  { name: 'Sandra R.',        rating: 5, location: 'La Jolla, CA', text: "My Range Rover was a mess from beach trips. These guys brought it back to showroom condition. Salt water and sand everywhere — gone. Can't say enough good things.", service: 'Full Detail' },
  { name: 'Kevin M.',         rating: 5, location: 'Oceanside, CA', text: 'Best detailing service I\'ve found in North County San Diego. Mobile service is so convenient — I just kept working while they detailed my truck in the driveway.', service: 'Exterior Detail' },
]

const Stars = ({ count = 5 }) => (
  <div className="flex gap-0.5">
    {[...Array(count)].map((_, i) => (
      <svg key={i} className="w-4 h-4" style={{ color: '#C9A84C' }} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
)

const GoogleBadge = () => (
  <div className="flex items-center gap-1.5 px-2 py-1 rounded" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
    <span className="text-xs text-gray-400 font-medium">Google Review</span>
  </div>
)

export default function ReviewsPage() {
  return (
    <>
      <SEO
        title="SwiftShine Reviews | San Diego Car Detailing Customer Testimonials"
        description="Read real SwiftShine customer reviews. San Diego's mobile car detailing service with 5-star ratings from La Jolla to Chula Vista, Carlsbad to Coronado."
        canonical="https://swiftshinedetailing.com/about/reviews"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-16" style={{ background: '#1B2A4A' }}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-6" style={{ background: 'rgba(201,168,76,0.1)', borderColor: 'rgba(201,168,76,0.35)' }}>
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#C9A84C', fontFamily: 'Barlow Condensed, sans-serif' }}>Customer Reviews</span>
          </div>
          <h1 className="text-white uppercase leading-none mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.8rem,8vw,5rem)' }}>
            What San Diego Drivers<br /><span style={{ color: '#C9A84C' }}>Are Saying About SwiftShine</span>
          </h1>
          {/* Star summary */}
          <div className="inline-flex flex-col items-center gap-2 mt-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-8 h-8" style={{ color: '#C9A84C' }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-300 text-sm">5.0 Average · 100+ Reviews · San Diego, CA</p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C 40%, transparent)' }} />
      </section>

      {/* Reviews Grid */}
      <SectionReveal className="py-16" style={{ background: '#0f2035' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allReviews.map(r => (
              <div key={r.name} className="flex flex-col gap-4 p-6 rounded-2xl border card-hover" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <div className="flex items-start justify-between">
                  <Stars count={r.rating} />
                  <GoogleBadge />
                </div>
                <p className="text-gray-400 text-sm leading-relaxed flex-1">"{r.text}"</p>
                <div className="flex items-end justify-between pt-2 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: '#ffffff' }}>{r.name}</p>
                    <p className="text-gray-400 text-xs">{r.location}</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ background: 'rgba(37,99,235,0.12)', color: '#2563EB', border: '1px solid rgba(37,99,235,0.25)' }}>
                    {r.service}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Leave a Review CTA */}
      <SectionReveal className="py-16" style={{ background: '#1B2A4A' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="uppercase text-white leading-none mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Had a Great Experience?<br /><span style={{ color: '#C9A84C' }}>Let Us Know!</span>
          </h2>
          <p className="text-gray-300 mb-8">Your feedback means the world to us and helps other San Diego drivers find quality mobile detailing.</p>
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
