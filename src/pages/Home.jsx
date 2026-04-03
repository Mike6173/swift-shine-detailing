import SEO from '../components/SEO'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import WhyUs from '../components/WhyUs'
import Reviews from '../components/Reviews'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <SEO
        title="SwiftShine Mobile Car Detailing San Diego | Book Now"
        description="San Diego's #1 mobile car detailing service. We come to you — exterior, interior, and ceramic coating. Serving all of San Diego County. Book today!"
        canonical="https://swiftshinedetailing.com/"
      />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <Reviews />
      <Contact />
    </>
  )
}
