import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useReveal } from '../hooks/useReveal'

const PHONE = '(619) 592-9088'
const PHONE_TEL = 'tel:+16195929088'

function SectionReveal({ children, className, style }) {
  const ref = useReveal()
  return <section ref={ref} className={`reveal ${className || ''}`} style={style}>{children}</section>
}

function AccordionItem({ question, children, open, onToggle }) {
  const contentRef = useRef(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    if (contentRef.current) {
      setHeight(open ? contentRef.current.scrollHeight : 0)
    }
  }, [open])

  return (
    <div
      className="border rounded-2xl overflow-hidden"
      style={{
        background: open ? 'rgba(37,99,235,0.06)' : 'rgba(255,255,255,0.03)',
        borderColor: open ? 'rgba(37,99,235,0.2)' : 'rgba(255,255,255,0.08)',
        transition: 'background 0.25s ease, border-color 0.25s ease',
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 px-6 py-5 text-left cursor-pointer"
        aria-expanded={open}
      >
        <h3
          className="text-base md:text-lg font-bold leading-snug"
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 700,
            color: open ? '#ffffff' : '#E8ECF1',
            transition: 'color 0.2s ease',
          }}
        >
          {question}
        </h3>
        <svg
          className="w-5 h-5 flex-shrink-0 mt-1"
          style={{
            color: open ? '#2563EB' : '#94A3B8',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s ease',
          }}
          fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        ref={contentRef}
        style={{
          maxHeight: `${height}px`,
          overflow: 'hidden',
          transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="px-6 pb-6 -mt-1">
          <div className="text-gray-400 text-sm md:text-base leading-relaxed space-y-3">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

const CheckIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#2563EB' }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

const faqData = [
  {
    question: 'How much does mobile car detailing cost in San Diego?',
    answer: 'Mobile car detailing in San Diego typically ranges from about $129 to $300+ for a full detail, depending on the size of the vehicle, its condition, and the level of service you choose. Heavily soiled interiors, pet hair, stain removal, and premium services like ceramic protection can increase the price. The best way to get accurate pricing is to base it on your vehicle and its current condition. We aim to provide clear, upfront pricing with no surprises.',
  },
  {
    question: 'What areas in San Diego do you service?',
    answer: 'We proudly serve customers throughout San Diego, including areas like La Jolla, Pacific Beach, Downtown, Del Mar, Chula Vista, Poway, and nearby communities. Mobile detailing is designed for convenience, so we come to your home, office, apartment, or other approved location.',
  },
  {
    question: 'Do you come to apartments, condos, and offices?',
    answer: 'Yes. We regularly detail vehicles at homes, apartments, condos, and office parking lots. As long as we have safe access to the vehicle and enough room to work, we can complete the service on-site while you go about your day.',
  },
  {
    question: 'How long does a mobile detail take?',
    answer: 'Most maintenance details take around 1.5 to 2 hours, while more comprehensive interior and exterior details usually take 2 to 4 or more hours. The time depends on your vehicle size, condition, and any add-on services requested. Vehicles with heavy buildup, pet hair, or stain treatment may take longer.',
  },
  {
    question: 'Do I need to provide water or power?',
    answer: 'No. We come prepared with professional equipment and can usually handle the service setup ourselves. Our goal is to make the process as convenient as possible, so you do not have to worry about supplying tools, products, or anything else unless discussed in advance.',
  },
  {
    question: 'What is included in a full detail?',
    answer: 'A full detail usually includes a thorough exterior wash, wheel and tire cleaning, window cleaning, interior vacuuming, wipe-down of major surfaces, and general interior refresh work. Depending on the package, additional services may include stain treatment, deeper interior cleaning, paint protection, or other upgrades.',
    hasLink: true,
  },
  {
    question: 'Is mobile detailing worth it compared to a regular car wash?',
    answer: 'For most vehicle owners, yes. A standard car wash is fast, but it usually focuses only on surface-level cleaning. Professional mobile detailing goes much deeper, helps protect interior and exterior surfaces, improves the way the vehicle looks and feels, and can help preserve long-term value. It is a better option for people who want quality results and convenience.',
  },
  {
    question: 'Can you remove pet hair, odors, stains, and sand?',
    answer: 'Yes, these are some of the most common issues we help with. Pet hair, trapped odors, stains, and beach sand can all build up quickly, especially with busy lifestyles and coastal living in San Diego. While the severity of the condition affects the final result, we can significantly improve most interiors and recommend the right level of service for your vehicle.',
  },
  {
    question: 'How often should I detail my car in San Diego?',
    answer: 'For many drivers in San Diego, a detail every 3 to 4 months is a smart baseline. Coastal sun exposure, salt air, dust, pollen, and beach sand can wear down both the inside and outside of your vehicle over time. If your car is parked outside often, driven daily, or frequently exposed to kids, pets, or beach activity, more frequent maintenance may make sense.',
  },
  {
    question: 'How do I book and how should I prepare for my appointment?',
    answer: 'Booking is simple. You can reach us online, by phone, or by text. Before the appointment, we recommend removing personal belongings and making sure the vehicle is accessible. We handle the rest and aim to make the process smooth from start to finish.',
    hasBookingLink: true,
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0)

  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'faq-schema'
    script.textContent = JSON.stringify(faqSchema)
    document.head.appendChild(script)
    return () => {
      const existing = document.getElementById('faq-schema')
      if (existing) existing.remove()
    }
  }, [])

  return (
    <>
      <SEO
        title="Mobile Car Detailing San Diego – Frequently Asked Questions"
        description="Have questions about mobile car detailing in San Diego? Pricing, service areas, water, timing, and more answered. Book your detail today."
        canonical="https://swiftshinedetailing.com/faq"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-16" style={{ background: '#1B2A4A' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(37,99,235,0.18) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-6" style={{ background: 'rgba(201,168,76,0.1)', borderColor: 'rgba(201,168,76,0.35)' }}>
            <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: '#C9A84C' }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#C9A84C', fontFamily: 'Barlow Condensed, sans-serif' }}>FAQ</span>
          </div>
          <h1 className="text-white uppercase leading-none mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.8rem,8vw,5rem)' }}>
            Frequently Asked<br /><span style={{ color: '#C9A84C' }}>Questions</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Booking a mobile car detail should not feel confusing. Below are the most common questions San Diego customers ask before scheduling, from pricing and timing to what is actually included. If you are comparing options, this page will help you make the right decision quickly.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C 40%, transparent)' }} />
      </section>

      {/* FAQ Accordion */}
      <SectionReveal className="py-16" style={{ background: '#0d1b2e' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="space-y-3">
            {faqData.map((item, i) => (
              <AccordionItem key={i} question={item.question} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}>
                <p>{item.answer}</p>
                {item.hasLink && (
                  <p>
                    <Link to="/contact" className="font-medium underline underline-offset-2 transition-colors" style={{ color: '#2563EB' }}>
                      Contact us for package-specific pricing and details
                    </Link>
                    , or explore our{' '}
                    <Link to="/services/exterior-detailing" className="font-medium underline underline-offset-2 transition-colors" style={{ color: '#2563EB' }}>exterior</Link>
                    ,{' '}
                    <Link to="/services/interior-detailing" className="font-medium underline underline-offset-2 transition-colors" style={{ color: '#2563EB' }}>interior</Link>
                    , and{' '}
                    <Link to="/services/ceramic-coating" className="font-medium underline underline-offset-2 transition-colors" style={{ color: '#2563EB' }}>ceramic coating</Link>
                    {' '}service pages.
                  </p>
                )}
                {item.hasBookingLink && (
                  <p>
                    <Link to="/contact" className="font-medium underline underline-offset-2 transition-colors" style={{ color: '#2563EB' }}>
                      Book online now
                    </Link>
                    {' '}or call us at{' '}
                    <a href={PHONE_TEL} className="font-medium underline underline-offset-2 transition-colors" style={{ color: '#C9A84C' }}>
                      {PHONE}
                    </a>.
                  </p>
                )}
              </AccordionItem>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* CTA */}
      <SectionReveal className="py-20" style={{ background: '#1B2A4A' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="uppercase text-white leading-none mb-5" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,5vw,3.5rem)' }}>
            Ready to Book<br /><span style={{ color: '#C9A84C' }}>Your Detail?</span>
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Skip the hassle of waiting at a shop. Our mobile detailing service is built for convenience, professional results, and easy scheduling throughout San Diego.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mb-10">
            {[
              { text: 'We come to you', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' },
              { text: 'Professional results', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z' },
              { text: 'Fast, convenient scheduling', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-2 justify-center">
                <CheckIcon />
                <span className="text-gray-200 text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="btn-gold px-8 py-4 rounded-lg text-white font-black text-lg tracking-widest uppercase"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
            >
              Book Your Detail
            </Link>
            <a
              href={PHONE_TEL}
              className="btn-outline-white px-8 py-4 rounded-lg font-bold text-lg tracking-widest uppercase"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
            >
              {PHONE}
            </a>
          </div>
        </div>
      </SectionReveal>
    </>
  )
}
