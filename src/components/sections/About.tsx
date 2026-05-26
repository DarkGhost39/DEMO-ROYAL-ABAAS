"use client"

import { motion } from "framer-motion"

const STATS = [
  { num: "500+", label: "Satisfied Clients" },
  { num: "8",    label: "Expert Staff"      },
  { num: "100%", label: "Premium Products"  },
]

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[340px] sm:h-[480px] order-2 lg:order-1"
          >
            {/* Main panel */}
            <div className="absolute top-0 left-0 w-[76%] h-[85%] rounded-3xl overflow-hidden bg-gradient-to-br from-[#F0DDD0] via-[#E8D0C0] to-[#D4B8A8] shadow-xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="font-cormorant font-light italic text-[#C9A870]/25 select-none"
                  style={{ fontSize: "clamp(6rem, 15vw, 9rem)" }}
                >
                  RA
                </span>
              </div>
              {/* Decorative lines */}
              <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-white/30 rounded-tl-sm" />
              <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-white/30 rounded-br-sm" />
            </div>

            {/* Accent panel */}
            <div className="absolute bottom-0 right-0 w-[50%] h-[52%] rounded-2xl overflow-hidden border-4 border-cream bg-gradient-to-br from-[#F5EAEA] to-[#EDD5D5] shadow-lg">
              <div className="absolute inset-0 flex items-center justify-center flex-col gap-1">
                <span className="font-cormorant text-4xl sm:text-5xl font-light text-gold leading-none">5★</span>
                <span className="font-jost text-[9px] tracking-[0.2em] uppercase text-charcoal/45">Rated Salon</span>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[42%] right-[28%] bg-charcoal text-ivory px-4 py-3 rounded-xl shadow-xl text-center min-w-[90px]"
            >
              <div className="font-cormorant text-2xl font-light text-gold leading-none">8</div>
              <div className="font-jost text-[8px] tracking-[0.15em] uppercase text-ivory/55 mt-0.5">Experts</div>
            </motion.div>
          </motion.div>

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <span className="font-jost text-[10px] tracking-[0.32em] uppercase text-gold mb-4 block">
              Our Story
            </span>

            <h2
              className="font-cormorant font-light text-charcoal leading-[1.05] mb-6"
              style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)" }}
            >
              Crafted for the<br />
              <em className="text-gold">Discerning Few</em>
            </h2>

            <span className="gold-rule mb-8 block" />

            <p className="font-jost text-sm sm:text-base font-light leading-[1.9] text-charcoal/62 mb-5">
              The Royal Abbas was born from a singular passion — to create a sanctuary
              where luxury beauty and precision grooming exist in perfect harmony.
              We believe elegance lives in the details, the unhurried touch, and the
              transformative power of artistry.
            </p>

            <p className="font-jost text-sm sm:text-base font-light leading-[1.9] text-charcoal/62 mb-10">
              Our master stylists and beauty experts bring international expertise
              to every appointment. Every service is a curated experience designed
              exclusively for you.
            </p>

            {/* Stats */}
            <div className="flex gap-8 sm:gap-12 pt-8 border-t border-charcoal/8">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-cormorant text-3xl sm:text-4xl font-light text-gold leading-none">
                    {s.num}
                  </div>
                  <div className="font-jost text-[9px] sm:text-[10px] tracking-[0.12em] uppercase text-charcoal/38 mt-2">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
