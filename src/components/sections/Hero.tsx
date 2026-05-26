"use client"

import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"
import { WA_URL } from "@/lib/constants"

const WaIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const STATS = [
  { num: "500+", label: "Happy Clients" },
  { num: "8",    label: "Expert Stylists" },
  { num: "5 ★",  label: "Rated Salon" },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FDF6F0] via-ivory to-[#F8EEF0]">

      {/* Ambient Orbs - CSS animated for performance */}
      <div
        aria-hidden="true"
        className="absolute top-[-8%] right-[-8%] w-[420px] h-[420px] sm:w-[600px] sm:h-[600px] rounded-full bg-[#EDD5D5]/35 blur-3xl animate-float pointer-events-none will-change-transform"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-5%] left-[-5%] w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] rounded-full bg-gold/12 blur-3xl animate-float-slow pointer-events-none will-change-transform"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#F5EAEA]/50 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-[20%] left-[15%] w-[180px] h-[180px] rounded-full bg-gold-light/20 blur-2xl animate-float-mid pointer-events-none will-change-transform"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-5 max-w-4xl mx-auto pt-20 pb-24">

        {/* Eyebrow Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-gold/30 rounded-full bg-white/60 backdrop-blur-sm mb-8 sm:mb-10"
        >
          <Sparkles size={11} className="text-gold" />
          <span className="font-jost text-[10px] sm:text-xs tracking-[0.28em] uppercase text-gold-dark">
            Luxury Unisex Salon · Est. 2024
          </span>
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-cormorant font-light text-charcoal leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3.8rem, 13vw, 9.5rem)" }}
          >
            The{" "}
            <em className="text-gold not-italic" style={{ fontStyle: "italic" }}>Royal</em>
            <br />
            <span className="font-medium">Abbas</span>
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="font-cormorant text-xl sm:text-2xl lg:text-3xl font-light italic text-dusty mb-6 sm:mb-8"
        >
          Where Elegance Meets Artistry
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="font-jost text-sm sm:text-base font-light text-charcoal/50 max-w-sm mx-auto leading-relaxed mb-10 sm:mb-12"
        >
          A premium sanctuary of beauty and grooming, crafted for those who demand nothing but the finest.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.72 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <motion.a
            href={WA_URL}
            target="_blank"
            rel="noreferrer noopener"
            whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-charcoal text-ivory font-jost text-xs tracking-[0.2em] uppercase rounded-full shadow-lg hover:bg-gold transition-colors duration-300"
          >
            <WaIcon />
            Book on WhatsApp
          </motion.a>

          <motion.a
            href="#services"
            whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-charcoal/18 text-charcoal/65 font-jost text-xs tracking-[0.2em] uppercase rounded-full hover:border-gold hover:text-gold transition-colors duration-300"
          >
            Explore Services
          </motion.a>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="flex items-center justify-center gap-8 sm:gap-14 mt-14 sm:mt-16 pt-8 sm:pt-10 border-t border-charcoal/8"
        >
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-cormorant text-2xl sm:text-4xl font-light text-gold leading-none">
                {s.num}
              </div>
              <div className="font-jost text-[9px] sm:text-[10px] tracking-[0.15em] uppercase text-charcoal/38 mt-1.5">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-jost text-[8px] tracking-[0.3em] uppercase text-charcoal/28">
          Scroll
        </span>
        <div className="w-px h-10 sm:h-14 bg-gradient-to-b from-gold/70 to-transparent animate-scroll-hint" />
      </motion.div>
    </section>
  )
}
