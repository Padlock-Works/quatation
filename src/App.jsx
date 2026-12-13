import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import FeatureSection from "./components/FeatureSection"
import Workflow from "./components/Workflow"
import Pricing from "./components/Pricing"
import Testimonials from "./components/Testimonials"
import Footer from "./components/Footer"
import QuotationTool from "./components/QuotationTool"

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-md bg-orange-600 px-4 py-3 text-white shadow-lg transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="max-w-7xl mx-auto pt-20 px-6">
        <HeroSection />
        <QuotationTool />
        <FeatureSection />
        <Workflow />
        <Pricing />
        <Testimonials />
      </main>
      <div className="max-w-7xl mx-auto px-6">
        <Footer />
      </div>
    </>
  )
}

export default App