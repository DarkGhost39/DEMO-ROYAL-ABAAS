"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Sparkles } from "lucide-react"
import { WA_URL, NAV_LINKS } from "@/lib/constants"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-xl shadow-sm border-b border-gold/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex flex-col leading-none">
            <span className="font-cormorant text-xl sm:text-2xl font-semibold tracking-[0.12em] text-charcoal uppercase">
              THE <span className="text-gold italic">ROYAL</span> ABBAS
            </span>
            <span className="hidden sm:block font-jost text-[9px] tracking-[0.3em] text-dusty uppercase mt-0.5">
              Luxury Unisex Salon
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-7 list-none">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-jost text-[11px] tracking-[0.15em] uppercase text-charcoal/55 hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={WA_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 px-6 py-2.5 bg-charcoal text-ivory font-jost text-[11px] tracking-[0.15em] uppercase rounded-full hover:bg-gold transition-colors duration-300"
              >
                <Sparkles size={11} />
                Book Now
              </a>
            </li>
          </ul>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden p-2 text-charcoal"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-ivory flex flex-col items-center justify-center"
          >
            {/* Close */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-5 right-5 p-2 text-charcoal"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>

            {/* Logo in menu */}
            <div className="absolute top-5 left-5 font-cormorant text-lg font-semibold tracking-[0.12em] text-charcoal uppercase">
              THE <span className="text-gold italic">ROYAL</span> ABBAS
            </div>

            {/* Links */}
            <div className="flex flex-col items-center gap-6">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="font-cormorant text-4xl font-light text-charcoal hover:text-gold transition-colors tracking-wide"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href={WA_URL}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.4 }}
                className="mt-4 flex items-center gap-3 px-10 py-4 bg-charcoal text-ivory font-jost text-sm tracking-[0.2em] uppercase rounded-full"
              >
                Book Appointment
              </motion.a>
            </div>

            {/* Bottom */}
            <p className="absolute bottom-8 font-jost text-[10px] tracking-[0.2em] uppercase text-charcoal/25">
              Where Elegance Meets Artistry
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
