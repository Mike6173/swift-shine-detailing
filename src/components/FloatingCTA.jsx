import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <Link
      to="/contact"
      className="float-btn fixed bottom-6 right-5 z-50 md:hidden btn-primary px-5 py-3.5 rounded-full text-white font-black text-sm tracking-widest uppercase flex items-center gap-2"
      style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
      Book Now
    </Link>
  )
}
