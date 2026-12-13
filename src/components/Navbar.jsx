import {Menu, X} from "lucide-react";
import { useState } from "react";


import logo from "../assets/logo.png";
import {navItems} from "../constants";
const Navbar = () => {
    const [mobileDrawerOpen,setMobileDrawerOpen] = useState(false);

    const toggleNavbar = () => setMobileDrawerOpen((open) => !open);
    const closeNavbar = () => setMobileDrawerOpen(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 py-3 text-slate-700 shadow-sm backdrop-blur-xl">
        <div className="container px-4 mx-auto relative text-sm">
            <div className="flex justify-between items-center">
                <div className="flex items-center flex-shrink-0">
                    <img className="w-10 h-10 mr-2" src={logo} alt="WebQuote logo" />
                    <span className="text-xl font-semibold tracking-tight text-slate-900">WebQuote</span>
                </div>
                <ul className="hidden lg:flex ml-14 space-x-12">
                    {navItems.map((item)=>(
                            <li key={item.href}>
                            <a href={item.href} onClick={closeNavbar} className="transition-colors hover:text-orange-700">{item.label}</a>
                        </li>
                    ))}
                </ul>
                <div className="hidden lg:flex justify-center space-x-12 items-center">
                    <a href="#quotation-tool" className="rounded-lg bg-orange-700 px-4 py-2 font-semibold text-white shadow-sm transition-colors hover:bg-orange-800">Get a quote</a>
                </div>
                <div className="lg:hidden md:flex flex-col justify-end">
                    <button
                        type="button"
                        onClick={toggleNavbar}
                        aria-label={mobileDrawerOpen ? "Close navigation" : "Open navigation"}
                        aria-expanded={mobileDrawerOpen}
                    >
                        {mobileDrawerOpen ? <X className="text-slate-700" /> : <Menu className="text-slate-700" />}
                    </button>
                </div>
            </div>
            {mobileDrawerOpen && (
                <div className="fixed inset-x-0 top-[4.25rem] z-20 w-full border-b border-slate-200 bg-white p-8 shadow-xl lg:hidden">
                    <ul>
                        {navItems.map((item)=>(
                            <li key={item.href} className="py-4">
                                <a href={item.href} onClick={closeNavbar} className="block font-medium text-slate-700">{item.label}</a>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-3">
                        <a href="#quotation-tool" onClick={closeNavbar} className="inline-flex rounded-lg bg-orange-700 px-4 py-2 font-semibold text-white">
                            Get a quote
                        </a>
                    </div>
                </div>
            )}
        </div>
    </nav>
  )
}

export default Navbar