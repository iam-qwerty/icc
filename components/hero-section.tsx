"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-[100vh] w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background Text - Behind Image */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none select-none"
        style={{ y: textY, opacity }}
      >
        <h1 className="text-headline text-foreground/[0.03] whitespace-nowrap">
          ICC STUDIOS
        </h1>
      </motion.div>

      {/* Floating Image Container */}
      <motion.div
        className="relative z-10 w-[45vw] max-w-[600px] aspect-[3/4]"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        style={{ scale: imageScale, y: imageY }}
      >
        {/* Image Frame */}
        <div className="relative w-full h-full overflow-hidden grain">
          <Image
            src="/icc7.jpg"
            alt="ICC Studios - Featured Work"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 45vw"
          />
          {/* Subtle vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
        </div>

        {/* Decorative Border Elements */}
        <motion.div
          className="absolute -top-4 -left-4 w-8 h-8 border-t border-l border-primary"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        />
        <motion.div
          className="absolute -bottom-4 -right-4 w-8 h-8 border-b border-r border-primary"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
        />
      </motion.div>

      {/* Overlapping Typography - Left Side */}
      <motion.div
        className="absolute left-6 md:left-16 top-1/2 -translate-y-1/2 z-20 pointer-events-none"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        style={{ opacity }}
      >
        <div className="flex flex-col">
          <span className="text-headline text-foreground leading-none">
            I
          </span>
          <span className="text-headline text-foreground leading-none">
            C
          </span>
          <span className="text-headline text-primary leading-none">
            C
          </span>
        </div>
      </motion.div>

      {/* Overlapping Typography - Right Side */}
      <motion.div
        className="absolute right-6 md:right-16 top-1/2 -translate-y-1/2 z-20 pointer-events-none text-right"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.9 }}
        style={{ opacity }}
      >
        <div className="flex flex-col items-end">
          <span className="text-technical text-muted-foreground tracking-[0.3em] mb-4">
            EST. 2019
          </span>
          <span className="font-serif text-[clamp(1.5rem,4vw,4rem)] text-foreground leading-tight">
            Visual
          </span>
          <span className="font-serif text-[clamp(1.5rem,4vw,4rem)] text-foreground leading-tight">
            Storytelling
          </span>
          <span className="font-serif text-[clamp(1.5rem,4vw,4rem)] text-primary leading-tight italic">
            Redefined
          </span>
        </div>
      </motion.div>

      {/* Bottom Center Tagline */}
      <motion.div
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <p className="text-technical text-muted-foreground tracking-[0.3em] max-w-md">
          A boutique photography agency crafting visual narratives for
          <br />
          <span className="text-primary">luxury brands worldwide</span>
        </p>
      </motion.div>
    </section>
  );
}
