import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'

const reviews = [
  { name: 'Jessica Trotter', text: 'Kaleb did an awesome job on my car! I have three kids and it was so dirty but he took the time to really get it back to where it deserves to be!' },
  { name: 'Dana Plum',       text: 'Absolutely amazing young man. He did a great job on both our SUV and pickup truck. Very respectful and courteous. I highly recommend him.' },
  { name: 'Luxuria',         text: 'Scheduled 3 of my cars with Swift Shine and got the complete package on all. They left it spotless. Will definitely be using again.' },
  { name: 'Jayde Lincoln',   text: "Kaleb came two days to detail my car because of too much dog hair. I was okay with that because it meant I didn't have to do any of it! Thank you!" },
  { name: 'Branden Hawkins', text: 'Car was spotless in no time. Doing a great job at what they do and seems like they love it.' },
]

const Stars = () => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-4 h-4" style={{ color: '#C9A84C' }} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
)

const GoogleLogo = () => (
  <svg className="w-5 h-5 opacity-60" viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
)

export default function Reviews() {
  const ref = useReveal()

  return (
    <section id="reviews" ref={ref} className="reveal py-20" style={{ background: '#1B2A4A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: '#C9A84C', fontFamily: 'Barlow Condensed, sans-serif' }}>Customer Reviews</p>
          <h2 className="uppercase leading-none text-white" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,3.75rem)' }}>
            What San Diego <span style={{ color: '#C9A84C' }}>Drivers Say</span>
          </h2>
          <div className="w-14 h-0.5 mx-auto mt-4" style={{ background: '#C9A84C' }} />
        </div>

        <div className="reviews-track">
          {reviews.map(r => (
            <div key={r.name} className="review-card card-hover-dark rounded-2xl border p-6 flex flex-col gap-4"
              style={{ background: '#243659', borderColor: 'rgba(255,255,255,0.1)' }}>
              <Stars />
              <p className="text-gray-300 text-sm leading-relaxed flex-1">"{r.text}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white text-sm">{r.name}</p>
                  <p className="text-gray-500 text-xs">Verified Customer</p>
                </div>
                <GoogleLogo />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/about/reviews" className="btn-gold px-8 py-3.5 rounded-lg text-white font-black tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>
            Read All Reviews
          </Link>
        </div>
      </div>
    </section>
  )
}
