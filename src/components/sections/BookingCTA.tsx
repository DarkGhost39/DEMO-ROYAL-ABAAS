"use client"

import { motion } from "framer-motion"
import { Clock, Phone, Sparkles } from "lucide-react"
import { WA_URL, SITE_PHONE } from "@/lib/constants"

const WaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const PERKS = [
  { icon: <Sparkles size={13} />, text: "Premium Products Only" },
  { icon: <Clock size={13} />,    text: "Open 7 Days a Week"   },
  { icon: <Phone size={13} />,    text: "Instant Confirmation" },
]

export default function BookingCTA() {
  return (
    <section className="relative py-24 sm:py-36 overflow-hidden bg-gradient-to-br from-[#FDF6F0] via-ivory to-[#F8EEF0]">
      {/* Orbs */}
      <div aria-hidden="true" className="absolute top-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#EDD5D5]/40 blur-3xl pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-[-15%] left-[-8%] w-[350px] h-[350px] rounded-full bg-gold/10 blur-3xl pointer-events-none" />
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#F5EAEA]/45 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center">

        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-jost text-[10px] tracking-[0.32em] uppercase text-gold mb-6 block"
        >
          Reserve Your Experience
        </motion.span>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-cormorant font-light text-charcoal leading-[1.05] mb-6"
          style={{ fontSize: "clamp(2.6rem, 7vw, 5rem)" }}
        >
          Ready for Your<br />
          <em className="text-gold">Royal Moment?</em>
        </motion.h2>

        {/* Rule */}
        <motion.span
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="gold-rule mx-auto block mb-8 origin-left"
        />

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-jost text-sm sm:text-base font-light text-charcoal/52 max-w-md mx-auto leading-relaxed mb-10 sm:mb-12"
        >
          Book your appointment in seconds. No forms, no waiting — just luxury, on your schedule.
        </motion.p>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.a
            href={WA_URL}
            target="_blank"
            rel="noreferrer noopener"
            whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-3 px-10 sm:px-14 py-4 sm:py-5 bg-[#25D366] text-white font-jost text-sm tracking-[0.2em] uppercase rounded-full shadow-2xl shadow-[#25D366]/30 hover:bg-[#1ebe5d] transition-colors duration-300"
          >
            <WaIcon />
            Book Now on WhatsApp
          </motion.a>
        </motion.div>

        {/* Phone fallback */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="font-jost text-xs text-charcoal/35 mt-5"
        >
          Or call us directly:{" "}
          <a href={`tel:${SITE_PHONE}`} className="text-gold hover:text-gold-dark transition-colors">
            {SITE_PHONE}
          </a>
        </motion.p>

        {/* Perks row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-10 mt-12 pt-10 border-t border-charcoal/8"
        >
          {PERKS.map(({ icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-2 font-jost text-xs text-charcoal/45 tracking-[0.05em]"
            >
              <span className="text-gold">{icon}</span>
              {text}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
