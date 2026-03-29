"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Code2, Bot, Database, Cloud, BarChart3, Settings } from "lucide-react"

const skillCategories = [
  {
    icon: Code2,
    name: "Languages & Frameworks",
    color: "primary",
    skills: ["Python", "Flask", "FastAPI", "HTML & CSS", "JavaScript", "REST APIs", "SQL"],
  },
  {
    icon: Bot,
    name: "AI & Automation",
    color: "accent",
    skills: [
      "n8n Workflow Automation",
      "OpenAI API",
      "Claude API",
      "LLM Integration",
      "Prompt Engineering",
      "WhatsApp Bot Dev",
      "Multi-Agent Pipelines",
      "AI Workflow Design",
    ],
  },
  {
    icon: Database,
    name: "Data & Storage",
    color: "secondary",
    skills: [
      "Elasticsearch (Expert)",
      "MongoDB",
      "MySQL",
      "Redis",
      "Data Modeling",
      "ETL Pipelines",
    ],
  },
  {
    icon: Cloud,
    name: "Cloud & DevOps",
    color: "green",
    skills: [
      "Azure (AKS, ACR, Key Vault)",
      "Docker",
      "Kubernetes",
      "Jenkins Pipelines",
      "Helm Charts",
      "CI/CD",
      "Terraform",
    ],
  },
  {
    icon: BarChart3,
    name: "BI & Visualization",
    color: "primary",
    skills: [
      "Databricks AI/BI",
      "Power BI",
      "Plotly / Dash",
      "Matplotlib / Seaborn",
      "Excel Automation",
      "Executive Dashboards",
    ],
  },
  {
    icon: Settings,
    name: "Tools & Practices",
    color: "accent",
    skills: [
      "Git & GitHub",
      "Agile / Scrum",
      "Jira",
      "Unit Testing (pytest)",
      "Code Review",
      "Documentation",
    ],
  },
]

const colorMap: Record<string, string> = {
  primary: "border-primary/30 hover:border-primary/60 hover:shadow-[0_0_20px_hsl(var(--primary)/0.3)]",
  secondary: "border-secondary/30 hover:border-secondary/60 hover:shadow-[0_0_20px_hsl(var(--secondary)/0.3)]",
  accent: "border-accent/30 hover:border-accent/60 hover:shadow-[0_0_20px_hsl(var(--accent)/0.3)]",
  green: "border-green-500/30 hover:border-green-500/60 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]",
}

const dotColorMap: Record<string, string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  accent: "bg-accent",
  green: "bg-green-500",
}

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="relative py-32 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-mono text-sm text-primary tracking-[4px] uppercase mb-4">
            Technical Arsenal
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit refined over 7+ years of engineering in the field
          </p>
        </motion.div>

        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  category.color === "primary" ? "bg-primary/10 text-primary" :
                  category.color === "secondary" ? "bg-secondary/10 text-secondary" :
                  category.color === "accent" ? "bg-accent/10 text-accent" :
                  "bg-green-500/10 text-green-500"
                }`}>
                  <category.icon size={20} />
                </div>
                <span className="font-semibold text-sm tracking-[3px] uppercase text-muted-foreground">
                  {category.name}
                </span>
                <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
              </div>

              {/* Skills Pills */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ 
                      duration: 0.3, 
                      delay: categoryIndex * 0.1 + skillIndex * 0.05 
                    }}
                    className={`
                      glass rounded-lg px-4 py-2.5 flex items-center gap-2.5
                      transition-all duration-300 cursor-default
                      hover:-translate-y-1
                      ${colorMap[category.color]}
                    `}
                  >
                    <span className={`w-2 h-2 rounded-full ${dotColorMap[category.color]}`} />
                    <span className="text-sm font-medium">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
