import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoImg from '../assets/logo.png'

const SERVICES = [
  { label: 'Exterior Detailing',                href: '/services/exterior-detailing' },
  { label: 'Interior Detailing',                href: '/services/interior-detailing' },
  { label: 'Ceramic Coating & Paint Protection', href: '/services/ceramic-coating' },
]
const ABOUT = [
  { label: 'About Us',        href: '/about' },
  { label: 'Reviews',         href: '/about/reviews' },
  { label: 'Why Swift Shine', href: '/about/why-swiftshine' },
  { label: 'FAQ',             href: '/faq' },
]

function Dropdown({ label, items, mobile }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (mobile) return
    const close = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [mobile])

  if (mobile) {
    return (
      <div>
        <button onClick={() => setOpen(v => !v)}
          className="w-full flex items-center justify-between px-6 py-4 text-gray-200 hover:text-white hover:bg-white/5 transition-colors font-medium border-b border-white/5">
          {label}
          <svg className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {open && (
          <div style={{ background: 'rgba(15,28,51,0.98)' }}>
            {items.map(item => (
              <Link key={item.href} to={item.href} onClick={() => setOpen(false)}
                className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5">
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1 text-gray-200 hover:text-white transition-colors text-sm font-medium tracking-wide py-4"
      >
        {label}
        <svg className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full pt-1 z-50" style={{ minWidth: '16rem' }}>
          <div
            className="w-64 rounded-xl shadow-2xl border border-white/10 overflow-hidden"
            style={{ background: '#162238', animation: 'fadeDown 0.15s ease' }}
          >
            {items.map(item => (
              <Link key={item.href} to={item.href} onClick={() => setOpen(false)}
                className="block px-5 py-3.5 text-sm text-gray-200 transition-colors border-b border-white/5 last:border-0"
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                onMouseLeave={e => e.currentTarget.style.background = ''}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'nav-scrolled' : ''}`}
      style={{ background: 'rgba(13,27,46,0.95)', backdropFilter: 'blur(16px)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

        {/* Logo — inverted to white so it's visible on dark bg */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logoImg}
            alt="SwiftShine Mobile Detailing Logo"
            className="h-10 w-auto object-contain"
            style={{ filter: 'brightness(0) invert(1)' }}
          />
          <span
            className="hidden sm:block text-white text-xl tracking-widest"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, letterSpacing: '0.12em' }}
          >
            SWIFT<span style={{ color: '#C9A84C' }}> SHINE</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          <Dropdown label="Services" items={SERVICES} />
          <Dropdown label="About"    items={ABOUT} />
          <Link to="/contact" className="text-gray-200 hover:text-white transition-colors text-sm font-medium tracking-wide py-4">
            Contact
          </Link>
          <Link to="/contact"
            className="btn-primary px-5 py-2.5 rounded-lg text-white text-sm font-black tracking-widest uppercase"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
          >
            Book Now
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          className={`md:hidden flex flex-col gap-1.5 p-2 ${menuOpen ? 'ham-open' : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Open menu"
        >
          <span className="ham-line block w-6 h-0.5 bg-white rounded" />
          <span className="ham-line block w-6 h-0.5 bg-white rounded" />
          <span className="ham-line block w-6 h-0.5 bg-white rounded" />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col border-t border-white/10" style={{ background: 'rgba(13,27,46,0.99)' }}>
          <Dropdown label="Services" items={SERVICES} mobile />
          <Dropdown label="About"    items={ABOUT}    mobile />
          <Link to="/contact"
            className="px-6 py-4 text-gray-200 hover:text-white hover:bg-white/5 transition-colors font-medium border-b border-white/5">
            Contact
          </Link>
          <div className="px-6 py-4">
            <Link to="/contact"
              className="btn-primary block text-center px-5 py-3 rounded-lg text-white font-black tracking-widest uppercase w-full"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}>
              Book Now
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </header>
  )
}
