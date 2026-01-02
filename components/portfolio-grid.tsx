"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Life Style",
    category: "Fashion Editorial",
    image: "/icc3.jpg",
    size: "large",
  },
  {
    id: 2,
    title: "Event",
    category: "Street Photography",
    image: "/icc13.jpg",
    size: "small",
  },
  {
    id: 3,
    title: "Portrait",
    category: "Portrait",
    image: "/icc1.jpg",
    size: "small",
  },
  {
    id: 4,
    title: "Noir Collection",
    category: "Product",
    image: "/icc6.jpg",
    size: "large",
  },
  {
    id: 5,
    title: "Chromatic",
    category: "Editorial",
    image: "/icc9.jpg",
    size: "wide",
  },
  {
    id: 6,
    title: "Fashion",
    category: "Art",
    image: "/icc15.jpg",
    size: "small",
  },
]

export function PortfolioGrid() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="work" ref={containerRef} className="py-24 md:py-32 px-6">
      <div className="container mx-auto">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">Selected Work</p>
          <h2 className="text-4xl md:text-6xl font-serif text-foreground">
            Featured <span className="italic text-primary">Projects</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px]">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${project.size === "large"
                ? "md:col-span-2 md:row-span-2"
                : project.size === "wide"
                  ? "md:col-span-2"
                  : ""
                }`}
              initial={{ opacity: 0, y: 100 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              data-cursor-hover
            >
              <motion.div
                className="w-full h-full relative"
                animate={{
                  scale: hoveredId === project.id ? 1.1 : 1,
                }}
                transition={{ duration: 0.6 }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes={
                    project.size === "large" || project.size === "wide"
                      ? "(max-width: 768px) 100vw, 50vw"
                      : "(max-width: 768px) 100vw, 25vw"
                  }
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={hoveredId === project.id ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-primary text-sm tracking-wide uppercase mb-2">{project.category}</p>
                </motion.div>
                <div className="flex items-end justify-between">
                  <h3 className="text-2xl md:text-3xl font-serif text-foreground">{project.title}</h3>
                  <motion.div
                    className="w-12 h-12 rounded-full bg-primary flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={hoveredId === project.id ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowUpRight className="w-5 h-5 text-primary-foreground" />
                  </motion.div>
                </div>
              </div>

              {/* Hover Border */}
              <motion.div
                className="absolute inset-0 border-2 border-primary rounded-2xl pointer-events-none"
                initial={{ opacity: 0 }}
                animate={hoveredId === project.id ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.button
            className="px-8 py-4 border border-border text-foreground font-medium rounded-full hover:bg-secondary transition-all inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
