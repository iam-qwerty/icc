"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Camera, Film, Palette, Sparkles, ChevronRight } from "lucide-react"

const services = [
  {
    icon: Camera,
    title: "Portrait Photography",
    description: "Capturing the essence of individuals with artistic precision and emotional depth.",
    price: "From $1,990",
    features: ["2-hour session", "30+ edited images", "Online gallery", "Print rights included"],
  },
  {
    icon: Film,
    title: "Commercial Shoots",
    description: "Elevating brands through compelling visual narratives that drive engagement.",
    price: "From $2,990",
    features: ["Full-day production", "50+ edited images", "Creative direction", "Usage rights"],
  },
  {
    icon: Palette,
    title: "Editorial Work",
    description: "Magazine-quality imagery that tells stories and sets trends.",
    price: "From $4,990",
    features: ["Multi-day shoots", "100+ edited images", "Styling consultation", "Publication ready"],
  },
  {
    icon: Sparkles,
    title: "Event Coverage",
    description: "Documenting your special moments with an artistic editorial approach.",
    price: "Custom Quote",
    features: ["Full event coverage", "Same-day previews", "Online gallery", "Unlimited images"],
  },
]

export function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [activeService, setActiveService] = useState<number | null>(null)

  return (
    <section id="services" ref={containerRef} className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">Services</p>
          <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-6">
            What I Can Help <span className="italic text-primary">You With</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From strategy to visuals, I offer tailored services to help your brand grow with clarity and impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative bg-background border border-border rounded-2xl p-8 cursor-pointer overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              onMouseEnter={() => setActiveService(index)}
              onMouseLeave={() => setActiveService(null)}
              data-cursor-hover
            >
              {/* Background Glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"
                initial={{ opacity: 0 }}
                animate={{ opacity: activeService === index ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="text-2xl font-serif text-primary">{service.price}</span>
                </div>

                <h3 className="text-2xl font-serif text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>

                <AnimatePresence>
                  {activeService === index && (
                    <motion.ul
                      className="space-y-3 mb-6"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {service.features.map((feature, fIndex) => (
                        <motion.li
                          key={fIndex}
                          className="flex items-center gap-3 text-muted-foreground"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: fIndex * 0.05 }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {feature}
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>

                <motion.div
                  className="flex items-center gap-2 text-primary font-medium"
                  animate={{ x: activeService === index ? 5 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  Learn More
                  <ChevronRight className="w-4 h-4" />
                </motion.div>
              </div>

              {/* Border Animation */}
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-primary"
                initial={{ width: 0 }}
                animate={{ width: activeService === index ? "100%" : 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
