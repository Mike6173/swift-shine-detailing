import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'

const features = [
  {
    icon: <svg className="w-5 h-5" style={{color:'#2563EB'}} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
    title: 'Mobile Convenience',
    desc: 'We come to your home, office, or anywhere in San Diego County. No drop-off needed.',
  },
  {
    icon: <svg className="w-5 h-5" style={{color:'#2563EB'}} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>,
    title: 'Eco-Friendly Products',
    desc: 'All products are biodegradable and non-toxic — safe for your family, pets, and the environment.',
  },
  {
    icon: <svg className="w-5 h-5" style={{color:'#2563EB'}} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>,
    title: 'Professional-Grade Results',
    desc: 'Industry-standard equipment and multi-step techniques that deliver a true showroom finish.',
  },
  {
    icon: <svg className="w-5 h-5" style={{color:'#2563EB'}} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>,
    title: 'Flexible Scheduling',
    desc: 'Book any day Mon–Sun, 7 AM – 5 PM. We work around your schedule, not the other way around.',
  },
]

export default function WhyUs() {
  const ref = useReveal()

  return (
    <section id="why-us" ref={ref} className="reveal py-20" style={{ background: '#0f2035', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          {/* Left */}
          <div className="md:w-1/2">
            <p className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: '#2563EB', fontFamily: 'Barlow Condensed, sans-serif' }}>Why Swift Shine?</p>
            <h2 className="uppercase leading-none mb-6" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.6rem,6vw,4.5rem)', color: '#ffffff' }}>
              We Don't Just<br /><span style={{ color: '#2563EB' }}>Clean Cars.</span><br />We Restore Pride.
            </h2>
            <p className="text-gray-400 text-base leading-relaxed mb-6">
              Every vehicle we touch gets the same care and precision we'd give our own. Premium products, meticulous process, and genuine pride in the results — that's the SwiftShine standard.
            </p>
            <div className="section-line" />
            <div className="flex gap-4 mt-6">
              <Link to="/contact" className="btn-primary px-7 py-3.5 rounded-lg text-white font-black tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>
                Book a Detail
              </Link>
              <Link to="/about/why-swiftshine" className="btn-outline-navy px-7 py-3.5 rounded-lg font-black tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>
                Learn More
              </Link>
            </div>
          </div>

          {/* Right */}
          <div className="md:w-1/2 space-y-4">
            {features.map(f => (
              <div key={f.title} className="flex items-start gap-5 p-5 rounded-2xl border card-hover" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ background: 'rgba(37,99,235,0.12)', border: '1.5px solid rgba(37,99,235,0.3)' }}>
                  {f.icon}
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, color: '#ffffff' }}>{f.title}</h4>
                  <p className="text-gray-400 text-sm">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
