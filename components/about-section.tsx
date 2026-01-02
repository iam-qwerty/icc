"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView, useScroll, useTransform } from "framer-motion"

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"])
  const textY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"])

  return (
    <section id="about" ref={containerRef} className="py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div className="relative" style={{ y: imageY }}>
            <motion.div
              className="relative aspect-[4/5] rounded-3xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1 }}
            >
              <Image
                src="/icc2.jpg"
                alt="Our studio"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
            </motion.div>

            {/* Floating Card */}
            <motion.div
              className="absolute -bottom-8 -right-8 bg-card border border-border p-6 rounded-2xl shadow-2xl max-w-xs"
              initial={{ opacity: 0, x: 50, y: 50 }}
              animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="text-5xl font-serif text-primary mb-2">15+</p>
              <p className="text-muted-foreground">Years crafting visual stories that resonate</p>
            </motion.div>

            {/* Decorative Element */}
            <motion.div
              className="absolute -top-4 -left-4 w-24 h-24 border-2 border-primary rounded-full"
              animate={{ rotate: 360 }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 20, ease: "linear" }}
            />
          </motion.div>

          {/* Content Side */}
          <motion.div style={{ y: textY }}>
            <motion.p
              className="text-primary text-sm tracking-[0.3em] uppercase mb-4"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              About Us
            </motion.p>
            <motion.h2
              className="text-4xl md:text-6xl font-serif text-foreground mb-8"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              The Person Behind the <span className="italic text-primary">Lens</span>
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground mb-6 leading-relaxed"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              We are a collective of visual storytellers, dedicated to capturing the extraordinary in the ordinary. Our
              approach blends technical precision with artistic intuition, creating images that don&apos;t just document
              moments—they immortalize them.
            </motion.p>
            <motion.p
              className="text-lg text-muted-foreground mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              From intimate portraits to grand commercial campaigns, we bring the same level of passion and
              perfectionism to every project.
            </motion.p>

            {/* Key Points */}
            <motion.div
              className="grid grid-cols-2 gap-6 mb-8"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {["Editorial Excellence", "Brand Storytelling", "Creative Direction", "Post-Production"].map(
                (point, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-foreground">{point}</span>
                  </div>
                ),
              )}
            </motion.div>

            <motion.button
              className="px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-all"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 107, 53, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Learn More About Us
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
