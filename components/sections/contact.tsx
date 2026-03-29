"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, Phone, Linkedin, Github } from "lucide-react"

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "ravitejapusarla1234@gmail.com",
    href: "mailto:ravitejapusarla1234@gmail.com",
    highlight: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 99597 54318",
    href: "tel:+919959754318",
    highlight: false,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/ravitejapusarla",
    href: "https://linkedin.com/in/ravitejapusarla",
    highlight: false,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/ravitejapusarla",
    href: "https://github.com/ravitejapusarla",
    highlight: false,
  },
]

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="relative py-32">
      <div ref={ref} className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="inline-block font-mono text-sm text-primary tracking-[4px] uppercase mb-4">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{"Let's Work Together"}</h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            {"I'm always open to discussing new opportunities, collaborations, or just having a chat about "}
            <span className="text-primary font-semibold">data engineering</span>,{" "}
            <span className="text-primary font-semibold">AI automation</span>, or the latest in tech.
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {contactItems.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="glass rounded-xl p-6 flex flex-col items-center gap-4 group hover:border-primary/30 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                <item.icon size={24} />
              </div>
              <div>
                <span className="block text-xs text-muted-foreground font-mono tracking-wider uppercase mb-1">
                  {item.label}
                </span>
                <span className={`text-sm break-all ${item.highlight ? "text-primary" : "text-foreground"}`}>
                  {item.value}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <a
            href="mailto:ravitejapusarla1234@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-background font-semibold tracking-wider rounded-lg hover:scale-105 transition-transform hover:glow-cyan"
          >
            <Mail size={20} />
            Send Me a Message
          </a>
        </motion.div>
      </div>
    </section>
  )
}
