"use client"

import { motion } from "framer-motion"
import { SERVICES } from "@/data/siteData"

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-lg mx-auto mb-14 sm:mb-16"
        >
          <span className="font-jost text-[10px] tracking-[0.32em] uppercase text-gold mb-4 block">
            What We Offer
          </span>
          <h2
            className="font-cormorant font-light text-charcoal leading-[1.05] mb-6"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)" }}
          >
            Premium{" "}
            <em className="text-gold">Services</em>
          </h2>
          <span className="gold-rule mx-auto block" />
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {SERVICES.map((svc) => (
            <motion.div
              key={svc.name}
              variants={item}
              whileHover={{ y: -7, transition: { duration: 0.28, ease: "easeOut" } }}
              className="group relative bg-cream border border-gold/10 rounded-2xl p-6 sm:p-7 cursor-default overflow-hidden transition-shadow hover:shadow-xl hover:shadow-gold/8 hover:border-gold/22"
            >
              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold/80 to-gold-light/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <span className="text-[1.7rem] mb-4 block leading-none text-gold">{svc.icon}</span>

              <h3 className="font-cormorant text-xl font-medium text-charcoal mb-3 leading-tight">
                {svc.name}
              </h3>

              <p className="font-jost text-sm font-light leading-relaxed text-charcoal/52 mb-5">
                {svc.desc}
              </p>

              <span className="font-jost text-xs tracking-[0.1em] text-gold font-medium uppercase">
                {svc.price}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
