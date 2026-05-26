"use client"

import { motion } from "framer-motion"
import { Crown } from "lucide-react"
import { TEAM } from "@/data/siteData"

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const card = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Team() {
  return (
    <section id="team" className="py-20 sm:py-32 bg-blush overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 sm:mb-16"
        >
          <span className="font-jost text-[10px] tracking-[0.32em] uppercase text-gold mb-4 block">
            The Artisans
          </span>
          <h2
            className="font-cormorant font-light text-charcoal leading-[1.05] mb-6"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)" }}
          >
            Meet Our{" "}
            <em className="text-gold">Expert Team</em>
          </h2>
          <span className="gold-rule block" />
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5"
        >
          {TEAM.map((member) => (
            <motion.div
              key={member.name}
              variants={card}
              whileHover={{ y: -9, transition: { duration: 0.28, ease: "easeOut" } }}
              className="bg-ivory rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-charcoal/8 transition-shadow cursor-default"
            >
              {/* Avatar */}
              <div className={`relative h-36 sm:h-48 flex items-center justify-center ${member.gradient}`}>
                <span className="font-cormorant text-5xl sm:text-7xl font-light text-white/75 select-none">
                  {member.initial}
                </span>
                {member.isOwner && (
                  <div className="absolute top-3 right-3 bg-charcoal/80 backdrop-blur-sm p-1.5 rounded-lg">
                    <Crown size={11} className="text-gold" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-4 sm:p-5">
                <h3 className="font-cormorant text-lg font-medium text-charcoal leading-tight mb-1">
                  {member.name}
                </h3>
                <p className="font-jost text-[9px] sm:text-[10px] tracking-[0.1em] uppercase text-gold mb-2 font-medium">
                  {member.role}
                </p>
                <p className="font-jost text-[11px] sm:text-xs text-charcoal/42 font-light leading-relaxed">
                  {member.expertise}
                </p>
                {member.isOwner && (
                  <span className="inline-flex items-center gap-1 mt-2 font-jost text-[8px] tracking-[0.15em] uppercase text-gold-dark bg-gold/10 px-2 py-1 rounded-full">
                    <Crown size={8} />
                    Founder
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
