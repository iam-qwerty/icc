"use client"

import { motion } from "framer-motion"

const marqueeItems = ["Editorial", "Fashion", "Commercial", "Portrait", "Product", "Architecture", "Lifestyle", "Event"]

export function MarqueeSection() {
  return (
    <section className="py-8 bg-primary overflow-hidden">
      <motion.div
        className="flex gap-12"
        animate={{ x: [0, -1920] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 20, ease: "linear" }}
      >
        {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
          <span
            key={index}
            className="text-2xl md:text-4xl font-serif text-primary-foreground whitespace-nowrap flex items-center gap-12"
          >
            {item}
            <span className="w-3 h-3 rounded-full bg-primary-foreground/50" />
          </span>
        ))}
      </motion.div>
    </section>
  )
}
