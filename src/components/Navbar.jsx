import {Menu, X} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import logo from "../assets/logo.png";
import {navItems} from "../constants";
const Navbar = () => {
    const [mobileDrawerOpen,setMobileDrawerOpen] = useState(false);
    const navRef = useRef(null);
    const menuButtonRef = useRef(null);

    const toggleNavbar = () => setMobileDrawerOpen((open) => !open);
    const closeNavbar = () => setMobileDrawerOpen(false);

    useEffect(() => {
        if (!mobileDrawerOpen) return undefined;

        const navElement = navRef.current;
        const handlePointerDown = (event) => {
            if (!navElement?.contains(event.target)) setMobileDrawerOpen(false);
        };
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setMobileDrawerOpen(false);
                menuButtonRef.current?.focus();
            }
        };
        const handleFocusOut = (event) => {
            if (!navElement?.contains(event.relatedTarget)) setMobileDrawerOpen(false);
        };
        const closeOnDesktop = () => {
            if (window.innerWidth >= 1024) setMobileDrawerOpen(false);
        };

        document.addEventListener("pointerdown", handlePointerDown);
        navElement?.addEventListener("focusout", handleFocusOut);
        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", closeOnDesktop);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            navElement?.removeEventListener("focusout", handleFocusOut);
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("resize", closeOnDesktop);
        };
    }, [mobileDrawerOpen]);

  return (
    <nav ref={navRef} aria-label="Main navigation" className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 py-2 text-slate-700 shadow-sm backdrop-blur-xl">
      <div className="container relative mx-auto px-4 text-sm">
        <div className="flex min-h-12 items-center justify-between gap-4">
          <a href="#main-content" onClick={closeNavbar} aria-label="WebQuote home" className="inline-flex min-h-11 shrink-0 items-center rounded-lg pr-2">
            <img className="mr-2 h-10 w-10" src={logo} alt="" />
            <span className="text-xl font-semibold tracking-tight text-slate-900">WebQuote</span>
          </a>
          <ul className="ml-auto hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-11 items-center rounded-md font-medium transition-colors hover:text-orange-800">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden items-center lg:flex">
            <a href="#quotation-tool" className="inline-flex min-h-11 items-center rounded-lg bg-orange-700 px-4 font-semibold text-white shadow-sm transition-colors hover:bg-orange-800">
              Get a quote
            </a>
          </div>
          <div className="flex items-center lg:hidden">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={toggleNavbar}
              aria-label={mobileDrawerOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileDrawerOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-orange-200 hover:bg-orange-50 hover:text-orange-800"
            >
              {mobileDrawerOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <div
          id="mobile-navigation"
          aria-hidden={!mobileDrawerOpen}
          className={`mobile-navigation-panel absolute inset-x-0 top-full z-50 rounded-b-2xl border border-slate-200 bg-white p-3 shadow-xl lg:hidden ${mobileDrawerOpen ? "is-open" : "is-closed"}`}
        >
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeNavbar}
                  className="flex min-h-12 items-center rounded-xl px-4 font-medium text-slate-700 transition-colors hover:bg-orange-50 hover:text-orange-900 focus-visible:bg-orange-50"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2 border-t border-slate-100 pt-3">
            <a
              href="#quotation-tool"
              onClick={closeNavbar}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-orange-700 px-4 font-semibold text-white shadow-sm transition-colors hover:bg-orange-800"
            >
              Build a quotation
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar