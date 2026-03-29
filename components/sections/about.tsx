"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { MapPin, Briefcase, GraduationCap, Mail, Phone, Sparkles } from "lucide-react"

function AnimatedCounter({ target, suffix = "+" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let start = 0
      const duration = 1500
      const step = target / (duration / 16)
      
      const timer = setInterval(() => {
        start += step
        if (start >= target) {
          setCount(target)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)

      return () => clearInterval(timer)
    }
  }, [isInView, target])

  return (
    <span ref={ref} className="text-4xl font-bold text-primary">
      {count}{suffix}
    </span>
  )
}

const stats = [
  { value: 7, label: "Years Experience" },
  { value: 2, label: "Fortune 500 Clients" },
  { value: 6, label: "Awards Won" },
  { value: 20, label: "Projects Delivered" },
]

const profileInfo = [
  { icon: MapPin, label: "Location", value: "Hyderabad, India" },
  { icon: Briefcase, label: "Current Role", value: "IT Analyst & Team Lead · TCS" },
  { icon: GraduationCap, label: "Education", value: "B.Tech · ANITS / Andhra University" },
  { icon: Mail, label: "Email", value: "ravitejapusarla1234@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 99597 54318" },
  { icon: Sparkles, label: "Specialization", value: "Data Platforms & AI Automation" },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative py-32">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-mono text-sm text-primary tracking-[4px] uppercase mb-4">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The Engineer Behind the Data
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Bridging data engineering excellence with next-generation AI automation
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground leading-relaxed">
              With <span className="text-primary font-semibold">7+ years of expertise</span> in
              data engineering and AI automation, I specialize in building sophisticated
              systems that transform raw data into actionable intelligence. From
              architecting Elasticsearch pipelines to building autonomous AI assistants,
              I bridge the gap between engineering excellence and real-world impact.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Currently leading a cross-functional team at{" "}
              <span className="text-primary font-semibold">Tata Consultancy Services</span>{" "}
              serving <span className="text-primary font-semibold">AMD</span> — architecting
              cloud-native data platforms on{" "}
              <span className="text-primary font-semibold">Kubernetes (AKS)</span> with automated
              reporting, advanced analytics, and Databricks AI/BI dashboards consumed by
              global leadership.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Beyond the day job, I&apos;ve built{" "}
              <span className="text-primary font-semibold">fully autonomous AI systems</span> —
              n8n + OpenAI + Claude powered agents that manage emails, schedule meetings,
              and answer natural language queries 24/7. I&apos;m passionate about the intersection
              of data, AI, and beautiful engineering.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="glass rounded-xl p-6 text-center group hover:border-primary/50 transition-colors"
                >
                  <AnimatedCounter target={stat.value} />
                  <span className="block text-sm text-muted-foreground mt-2 tracking-wider uppercase">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass rounded-2xl p-8 relative overflow-hidden"
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />

            {/* Avatar */}
            <div className="relative mb-8 flex justify-center">
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl font-bold text-background relative">
                RT
                <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-pulse" 
                     style={{ transform: "scale(1.15)" }} />
              </div>
            </div>

            {/* Info Rows */}
            <div className="space-y-3">
              {profileInfo.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-primary/5 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                    <item.icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block text-xs text-muted-foreground font-mono tracking-wider uppercase">
                      {item.label}
                    </span>
                    <span className="block text-sm text-foreground truncate">
                      {item.value}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
