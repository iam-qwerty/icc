"use client"

import type React from "react"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Send, MapPin, Mail, Phone } from "lucide-react"

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formState)
  }

  return (
    <section id="contact" ref={containerRef} className="py-24 md:py-32 bg-card relative overflow-hidden">
      {/* Decorative Elements */}
      <motion.div
        className="absolute top-20 right-20 w-72 h-72 rounded-full bg-primary/5 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 8 }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">Contact</p>
          <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-6">
            Let&apos;s Start <span className="italic text-primary">Planning</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to create something extraordinary? Get in touch and let&apos;s discuss your vision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-serif text-foreground mb-8">Get in Touch</h3>
            <div className="space-y-6">
              {[
                { icon: MapPin, label: "Studio Location", value: "123 Creative Street, NYC 10001" },
                { icon: Mail, label: "Email Us", value: "hello@lumiere.studio" },
                { icon: Phone, label: "Call Us", value: "+1 (555) 123-4567" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 group"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">{item.label}</p>
                    <p className="text-foreground font-medium">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-12">
              <p className="text-muted-foreground text-sm mb-4">Follow Us</p>
              <div className="flex gap-4">
                {["Instagram", "Behance", "LinkedIn"].map((social, index) => (
                  <motion.a
                    key={social}
                    href="#"
                    className="px-4 py-2 border border-border rounded-full text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  >
                    {social}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Your Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="John Doe"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Email Address</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="john@example.com"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">Project Type</label>
              <select
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:border-primary focus:outline-none transition-colors"
                value={formState.project}
                onChange={(e) => setFormState({ ...formState, project: e.target.value })}
              >
                <option value="">Select a service</option>
                <option value="portrait">Portrait Photography</option>
                <option value="commercial">Commercial Shoot</option>
                <option value="editorial">Editorial Work</option>
                <option value="event">Event Coverage</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">Message</label>
              <textarea
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:border-primary focus:outline-none transition-colors min-h-[150px] resize-none"
                placeholder="Tell us about your project..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              />
            </div>
            <motion.button
              type="submit"
              className="w-full px-8 py-4 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(255, 107, 53, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message
              <Send className="w-4 h-4" />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
