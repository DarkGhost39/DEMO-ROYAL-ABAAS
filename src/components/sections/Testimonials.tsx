"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"
import { TESTIMONIALS } from "@/data/siteData"

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 sm:py-32 bg-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-lg mx-auto mb-12 sm:mb-16"
        >
          <span className="font-jost text-[10px] tracking-[0.32em] uppercase text-gold mb-4 block">
            Client Voices
          </span>
          <h2
            className="font-cormorant font-light text-ivory leading-[1.05] mb-6"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)" }}
          >
            What Clients{" "}
            <em className="text-gold">Are Saying</em>
          </h2>
          <span className="gold-rule mx-auto block" />
        </motion.div>

        {/* Mobile: horizontal scroll | Desktop: grid */}
        <div className="overflow-x-auto sm:overflow-visible pb-4 sm:pb-0 -mx-5 sm:mx-0 px-5 sm:px-0 scroll-snap-x">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 w-max sm:w-auto"
          >
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
                className="scroll-snap-item w-[82vw] sm:w-auto flex-shrink-0 sm:flex-shrink bg-white/[0.04] border border-white/8 rounded-2xl p-6 sm:p-8 hover:bg-white/[0.07] hover:border-gold/25 transition-colors duration-300 backdrop-blur-sm"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} size={12} className="text-gold fill-gold" />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-cormorant text-lg sm:text-xl font-light italic text-ivory/80 leading-[1.7] mb-6">
                  &ldquo;{t.review}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center flex-shrink-0`}
                  >
                    <span className="font-cormorant text-lg font-medium text-ivory">
                      {t.initial}
                    </span>
                  </div>
                  <div>
                    <p className="font-jost text-sm font-medium text-ivory leading-tight">{t.name}</p>
                    <p className="font-jost text-[10px] text-ivory/38 font-light mt-0.5">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mt-12 pt-10 border-t border-white/8"
        >
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18} className="text-gold fill-gold" />
            ))}
          </div>
          <p className="font-jost text-sm font-light text-ivory/45 text-center">
            5.0 average · Based on 500+ happy clients
          </p>
        </motion.div>
      </div>
    </section>
  )
}
