"use client"

import { motion } from "framer-motion"

export function Footer() {
  return (
    <footer className="py-16 border-t border-border">
      <div className="container mx-auto px-6">
        {/* Large Logo */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl md:text-9xl font-serif text-foreground tracking-tight">
            ICC Studios
            <span className="text-primary">.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <p className="text-muted-foreground max-w-md leading-relaxed">
              Crafting visual narratives that transcend the ordinary. Every frame tells a story, every moment captured
              becomes eternal.
            </p>
          </div>
          <div>
            <h4 className="text-foreground font-medium mb-4">Navigation</h4>
            <ul className="space-y-2">
              {["Work", "About", "Services", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-foreground font-medium mb-4">Legal</h4>
            <ul className="space-y-2">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border">
          <p className="text-muted-foreground text-sm">© 2025 ICC Studios Studio. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            {["Instagram", "Behance", "LinkedIn", "Twitter"].map((social) => (
              <motion.a
                key={social}
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
                whileHover={{ y: -2 }}
              >
                {social}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
