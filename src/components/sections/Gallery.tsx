"use client"

import { motion } from "framer-motion"
import { GALLERY } from "@/data/siteData"

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}

const item = {
  hidden: { opacity: 0, scale: 0.93 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-32 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 sm:mb-16"
        >
          <div>
            <span className="font-jost text-[10px] tracking-[0.32em] uppercase text-gold mb-4 block">
              Visual Portfolio
            </span>
            <h2
              className="font-cormorant font-light text-charcoal leading-[1.05] mb-6"
              style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)" }}
            >
              The <em className="text-gold">Abbas</em><br className="sm:hidden" /> Aesthetic
            </h2>
            <span className="gold-rule block" />
          </div>
          <p className="font-jost text-sm font-light text-charcoal/45 max-w-[260px] leading-relaxed">
            A glimpse into our world of luxury beauty, artful transformation, and premium craft.
          </p>
        </motion.div>

        {/* Mosaic Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {GALLERY.map((g, idx) => (
            <motion.div
              key={g.label}
              variants={item}
              whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group ${
                g.tall ? "row-span-2" : ""
              } ${idx === 0 ? "aspect-[3/4] sm:row-span-2" : idx === 4 ? "sm:row-span-2 aspect-[3/4]" : "aspect-square"}`}
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 ${g.gradient} transition-transform duration-500 group-hover:scale-105`} />

              {/* Decorative character */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-cormorant text-[5rem] sm:text-[7rem] font-light text-white/12 select-none leading-none">
                  {g.char}
                </span>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/25 transition-colors duration-400" />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 bg-gradient-to-t from-charcoal/55 via-charcoal/15 to-transparent translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-jost text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-white/90 font-medium">
                  {g.label}
                </p>
                <p className="font-jost text-[8px] tracking-[0.1em] text-white/55 mt-0.5">
                  {g.sublabel}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
