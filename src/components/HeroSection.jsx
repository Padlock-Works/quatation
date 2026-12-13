import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

const HeroSection = () => {
  return (
    <section className="relative isolate flex flex-col items-center overflow-hidden rounded-[2rem] border border-orange-100 bg-white/75 px-5 py-14 shadow-2xl sm:px-10 lg:mt-4 lg:py-20">
        <div className="ambient-float pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-orange-200/50 blur-3xl" aria-hidden="true" />
        <div className="ambient-float-delayed pointer-events-none absolute -bottom-48 -left-20 -z-10 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" aria-hidden="true" />
        <p className="hero-enter mb-5 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold tracking-wide text-orange-800">
            Thoughtful digital services for growing businesses
        </p>
        <h1 className="hero-enter hero-enter-delay-1 max-w-5xl text-center text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            Websites, Security & Booking Systems
            <span className="block bg-gradient-to-r from-orange-800 via-orange-700 to-red-800 bg-clip-text text-transparent">
                For Kenyan Businesses
            </span>            
        </h1>
        <p className="hero-enter hero-enter-delay-2 mt-6 max-w-3xl text-center text-base leading-8 text-slate-600 sm:text-lg">
            I build business websites, provide practical security reviews, and create hotel and guesthouse booking systems in Kenya.
            Compare your options and get a clear estimate starting at KES 15,000.
        </p>
        <div className="hero-enter hero-enter-delay-3 my-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <a href="#quotation-tool" className="rounded-xl bg-gradient-to-r from-orange-700 to-orange-800 px-6 py-3 text-center font-semibold text-white shadow-lg shadow-orange-200 transition-transform hover:-translate-y-0.5">
                Explore project pricing
            </a>
            <a href="https://wa.me/254111250188" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-slate-300 bg-white/80 px-6 py-3 text-center font-semibold text-slate-700 transition-colors hover:border-orange-300 hover:bg-orange-50">
                Ask me a question
            </a>
        </div>
        <div className="hero-enter hero-enter-delay-3 mt-5 grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2">
            <video autoPlay loop muted playsInline preload="metadata" aria-label="Preview of a website project" className="aspect-video w-full rounded-2xl border border-white object-cover shadow-xl shadow-slate-900/10 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
            <source src={video1} type="video/mp4" />
            </video>
            <video autoPlay loop muted playsInline preload="metadata" aria-label="Preview of a digital product in use" className="aspect-video w-full rounded-2xl border border-white object-cover shadow-xl shadow-slate-900/10 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
            <source src={video2} type="video/mp4" />
            </video>
        </div>
    </section>
  )
}

export default HeroSection
