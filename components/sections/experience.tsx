"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const experiences = [
  {
    title: "IT Analyst & Team Lead",
    company: "Tata Consultancy Services",
    client: "Client: AMD (Fortune 500)",
    period: "2021 - Present",
    color: "primary",
    points: [
      "Lead a cross-functional team of 5 engineers, delivering enterprise data platforms for AMD global operations",
      "Architected and deployed AKS-based microservices handling 10M+ daily events with 99.9% uptime",
      "Built Databricks AI/BI dashboards consumed by C-suite, reducing reporting latency by 80%",
      "Automated Elasticsearch cluster management, cutting maintenance overhead by 60%",
      "Implemented multi-tenant authentication and RBAC, securing data for 1,000+ users",
    ],
    tags: ["Python", "Kubernetes", "Databricks", "Elasticsearch", "Azure"],
  },
  {
    title: "Systems Engineer & Python Developer",
    company: "Tata Consultancy Services",
    client: "Client: AMD",
    period: "2018 - 2021",
    color: "secondary",
    points: [
      "Designed and built internal reporting portals using Flask, serving 500+ daily users",
      "Developed Python ETL pipelines processing 50GB+ data nightly from SAP and Oracle sources",
      "Migrated legacy Perl scripts to Python, improving execution speed by 3x",
      "Created reusable libraries for Elasticsearch ingestion adopted across 3 teams",
      "Implemented CI/CD pipelines (Jenkins, Docker), reducing deployment time from hours to minutes",
    ],
    tags: ["Flask", "ETL", "Docker", "Jenkins", "SQL"],
  },
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="relative py-32 bg-gradient-to-b from-transparent via-secondary/[0.02] to-transparent">
      <div ref={ref} className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-mono text-sm text-primary tracking-[4px] uppercase mb-4">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Professional Experience</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            7+ years of impactful engineering across Fortune 500 companies
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-12 pb-16 last:pb-0"
            >
              {/* Timeline dot */}
              <div className={`absolute left-0 top-2 w-4 h-4 rounded-full -translate-x-1/2 ${
                exp.color === "primary" 
                  ? "bg-primary shadow-[0_0_12px_hsl(var(--primary))]" 
                  : "bg-secondary shadow-[0_0_12px_hsl(var(--secondary))]"
              }`} />

              {/* Card */}
              <div className="glass rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 group relative overflow-hidden">
                {/* Gradient hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">{exp.title}</h3>
                      <p className={`font-semibold ${
                        exp.color === "primary" ? "text-accent" : "text-secondary"
                      }`}>
                        {exp.company}
                      </p>
                      <p className="text-sm text-muted-foreground font-mono">{exp.client}</p>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-sm font-mono ${
                      exp.color === "primary"
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "bg-secondary/10 text-secondary border border-secondary/20"
                    }`}>
                      {exp.period}
                    </span>
                  </div>

                  {/* Points */}
                  <ul className="space-y-3 mb-6">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex gap-3 text-muted-foreground">
                        <span className="text-primary mt-1.5">▹</span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded text-xs font-mono bg-secondary/10 text-secondary border border-secondary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
