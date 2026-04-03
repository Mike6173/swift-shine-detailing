import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import ExteriorDetailing from './pages/ExteriorDetailing'
import InteriorDetailing from './pages/InteriorDetailing'
import CeramicCoating from './pages/CeramicCoating'
import AboutPage from './pages/AboutPage'
import ReviewsPage from './pages/ReviewsPage'
import WhySwiftShine from './pages/WhySwiftShine'
import ContactPage from './pages/ContactPage'
import FAQPage from './pages/FAQPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/"                            element={<Home />} />
        <Route path="/services/exterior-detailing" element={<ExteriorDetailing />} />
        <Route path="/services/interior-detailing" element={<InteriorDetailing />} />
        <Route path="/services/ceramic-coating"    element={<CeramicCoating />} />
        <Route path="/about"                        element={<AboutPage />} />
        <Route path="/about/reviews"                element={<ReviewsPage />} />
        <Route path="/about/why-swiftshine"         element={<WhySwiftShine />} />
        <Route path="/faq"                          element={<FAQPage />} />
        <Route path="/contact"                      element={<ContactPage />} />
      </Route>
    </Routes>
  )
}
