import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import logoImg from '../assets/logo.png'

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    function resize() {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      init()
    }

    function Particle() {
      this.x     = Math.random() * canvas.width
      this.y     = Math.random() * canvas.height
      this.r     = Math.random() * 1.5 + 0.3
      this.vx    = (Math.random() - 0.5) * 0.3
      this.vy    = (Math.random() - 0.5) * 0.3
      this.alpha = Math.random() * 0.45 + 0.08
      this.color = Math.random() > 0.6 ? '#C9A84C' : '#E8ECF1'
    }

    function init() {
      particles = []
      const count = Math.floor((canvas.width * canvas.height) / 10000)
      for (let i = 0; i < count; i++) particles.push(new Particle())
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
      })
      ctx.globalAlpha = 1
      animId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center text-center hero-glow overflow-hidden pt-16">
      <canvas ref={canvasRef} id="particles" style={{ width: '100%', height: '100%' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-20">

        {/* Logo image */}
        <div className="flex justify-center mb-8">
          <img src={logoImg} alt="SwiftShine Mobile Detailing San Diego" className="h-24 md:h-32 w-auto object-contain drop-shadow-2xl" style={{ filter: 'brightness(0) invert(1)' }} />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 badge-anim rounded-full border px-4 py-1.5 mb-6"
          style={{ background: 'rgba(201,168,76,0.12)', borderColor: 'rgba(201,168,76,0.4)' }}>
          <span className="w-2 h-2 rounded-full inline-block" style={{ background: '#C9A84C' }} />
          <span className="text-sm font-semibold tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', color: '#C9A84C' }}>
            Est. 2022 · San Diego, CA
          </span>
        </div>

        {/* Headline */}
        <h1 className="leading-none mb-4 text-white uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(3rem, 10vw, 6.5rem)', letterSpacing: '0.04em' }}>
          SWIFT <span style={{ color: '#C9A84C' }}>SHINE</span>
        </h1>
        <p className="text-xl md:text-2xl font-semibold text-gray-200 tracking-wide mb-3" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
          Mobile Car Detailing That Comes to You
        </p>
        <p className="text-gray-400 text-base mb-8 max-w-xl mx-auto">
          Professional auto detailing serving all of San Diego County — from La Jolla to Chula Vista, we bring the detail shop to your driveway.
        </p>

        {/* Promo */}
        <div className="inline-block mb-10 px-5 py-2.5 rounded-lg" style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.35)' }}>
          <p className="font-semibold tracking-wide" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, color: '#C9A84C', fontSize: '1.1rem' }}>
            🔥 Get 50% off this month when you try our services!
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="btn-primary px-8 py-4 rounded-lg text-white font-black text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}>
            Book Now
          </Link>
          <a href="#services" className="btn-outline-white px-8 py-4 rounded-lg text-white font-bold text-lg tracking-widest uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>
            View Services
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs tracking-widest uppercase text-gray-400">Scroll</span>
          <div className="w-0.5 h-8 rounded-full" style={{ background: 'linear-gradient(to bottom, #C9A84C, transparent)' }} />
        </div>
      </div>

      {/* Gold bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #C9A84C 40%, #E8ECF1 50%, #C9A84C 60%, transparent)' }} />
    </section>
  )
}
