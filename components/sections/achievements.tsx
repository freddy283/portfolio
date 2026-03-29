"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Trophy, Star, Zap, Award, Shield, Sparkles } from "lucide-react"

const achievements = [
  {
    icon: Trophy,
    badge: "Award",
    badgeColor: "accent",
    title: "Star of the Quarter — Q4 2024",
    description: "Recognized for exceptional leadership in delivering the AKS migration ahead of schedule while mentoring 3 junior engineers.",
  },
  {
    icon: Zap,
    badge: "Innovation",
    badgeColor: "primary",
    title: "Built Autonomous AI Assistant",
    description: "Designed and deployed a fully autonomous AI assistant using n8n + OpenAI + Claude that handles 100+ daily user queries with zero human intervention.",
  },
  {
    icon: Star,
    badge: "Award",
    badgeColor: "accent",
    title: "On The Spot Award — 2023",
    description: "Awarded for resolving a critical production outage within 2 hours, preventing $500K+ in potential revenue loss.",
  },
  {
    icon: Award,
    badge: "Recognition",
    badgeColor: "primary",
    title: "Best Team Award — 2022",
    description: "Led the team recognized for highest customer satisfaction scores across all TCS AMD engagements.",
  },
  {
    icon: Shield,
    badge: "Innovation",
    badgeColor: "primary",
    title: "WhatsApp AI Bot for Internal Ops",
    description: "Built a WhatsApp bot integrated with Claude API that automates leave requests, meeting scheduling, and HR queries.",
  },
  {
    icon: Sparkles,
    badge: "Award",
    badgeColor: "accent",
    title: "Service Excellence Award — 2021",
    description: "Awarded for maintaining 99.99% uptime on critical Elasticsearch clusters serving 1M+ daily searches.",
  },
]

const certifications = [
  { name: "Microsoft Azure Fundamentals", org: "Microsoft", color: "primary" },
  { name: "Databricks Certified Associate", org: "Databricks", color: "accent" },
  { name: "Elasticsearch Certified Engineer", org: "Elastic", color: "secondary" },
  { name: "Python Professional Certificate", org: "PCEP", color: "green" },
]

export function AchievementsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="achievements" className="relative py-32 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-mono text-sm text-primary tracking-[4px] uppercase mb-4">
            Recognition
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Achievements & Awards</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Milestones that reflect dedication, innovation, and impact
          </p>
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
            >
              {/* Holographic shimmer effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-br from-transparent via-foreground/5 to-transparent rotate-[30deg] translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-700" />
              </div>

              <div className="relative">
                <div className="text-4xl mb-4">
                  <achievement.icon size={40} className={
                    achievement.badgeColor === "primary" ? "text-primary" :
                    achievement.badgeColor === "accent" ? "text-accent" : "text-secondary"
                  } />
                </div>
                
                <span className={`inline-block px-3 py-1 rounded text-xs font-mono tracking-wider mb-4 ${
                  achievement.badgeColor === "primary" 
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "bg-accent/10 text-accent border border-accent/20"
                }`}>
                  {achievement.badge}
                </span>

                <h3 className="font-bold text-foreground mb-3 leading-tight">
                  {achievement.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8">Certifications</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="glass rounded-xl p-5 flex items-center gap-4 group hover:border-primary/30 hover:translate-x-1 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${
                  cert.color === "primary" ? "bg-primary/10" :
                  cert.color === "accent" ? "bg-accent/10" :
                  cert.color === "secondary" ? "bg-secondary/10" :
                  "bg-green-500/10"
                }`}>
                  <Award size={24} className={
                    cert.color === "primary" ? "text-primary" :
                    cert.color === "accent" ? "text-accent" :
                    cert.color === "secondary" ? "text-secondary" :
                    "text-green-500"
                  } />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-foreground">{cert.name}</h4>
                  <p className="text-xs text-muted-foreground font-mono">{cert.org}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
