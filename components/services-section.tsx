"use client"

import {
  Settings,
  Shield,
  BarChart3,
  Monitor,
  Users,
  RefreshCw,
  Briefcase,
  Sparkles,
  ArrowUpRight,
} from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { TiltCard } from "./tilt-card"

const BLUEBIX_BASE = "https://www.bluebixinc.com"

const services = [
  {
    icon: Settings,
    title: "Workforce Optimization and Efficiency Consulting",
    desc: "Streamline operations and maximize workforce productivity.",
    gradient: "from-[#2563eb] to-[#3b82f6]",
  },
  {
    icon: Shield,
    title: "Compliance and Regulatory Advisory",
    desc: "Navigate complex regulations with expert guidance.",
    gradient: "from-[#7c3aed] to-[#8b5cf6]",
  },
  {
    icon: BarChart3,
    title: "HR Analytics and Workforce Planning",
    desc: "Data-driven insights for strategic workforce decisions.",
    gradient: "from-[#06b6d4] to-[#22d3ee]",
  },
  {
    icon: Monitor,
    title: "Technology and Digital Transformation",
    desc: "Modernize your business with cutting-edge technology.",
    gradient: "from-[#f59e0b] to-[#fbbf24]",
  },
  {
    icon: Users,
    title: "Leadership Development and Talent Management",
    desc: "Build high-performing leaders and teams.",
    gradient: "from-[#22c55e] to-[#4ade80]",
  },
  {
    icon: RefreshCw,
    title: "Flexible Workforce Solutions",
    desc: "Adaptable staffing for changing business needs.",
    gradient: "from-[#ec4899] to-[#f472b6]",
  },
  {
    icon: Briefcase,
    title: "Comprehensive Staffing Solutions",
    desc: "End-to-end recruitment and placement services.",
    gradient: "from-[#2563eb] to-[#7c3aed]",
  },
  {
    icon: Sparkles,
    title: "Oppora.AI",
    desc: "AI-powered recruitment and talent matching platform.",
    gradient: "from-[#06b6d4] to-[#2563eb]",
  },
]

export function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation(0.05)

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-card py-24 lg:py-32"
      id="services"
    >
      {/* Background */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #2563eb 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          className={`mb-20 text-center transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#2563eb]/5 px-4 py-2">
            <div className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb]">
              Our Services
            </span>
          </div>
          <h2 className="mb-5 text-3xl font-black text-primary lg:text-5xl text-balance">
            Services We{" "}
            <span className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] bg-clip-text text-transparent">
              Provide
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground lg:text-lg">
            Comprehensive consulting solutions designed to transform your
            business and drive sustainable growth.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <TiltCard
              key={service.title}
              className={`rounded-2xl transition-all duration-700 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              }`}
              glareColor="rgba(37,99,235,0.08)"
            >
              <a
                href={`${BLUEBIX_BASE}/#services`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-background p-7 transition-all duration-500 hover:border-[#2563eb]/20 hover:shadow-2xl"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Top accent */}
                <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#2563eb] to-[#3b82f6] transition-transform duration-500 group-hover:scale-x-100" />

                {/* Icon */}
                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${service.gradient} text-[#ffffff] shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl`}
                >
                  <service.icon className="h-6 w-6" />
                </div>

                <h3 className="mb-2 text-sm font-bold leading-snug text-primary group-hover:text-[#2563eb]">
                  {service.title}
                </h3>
                <p className="mb-4 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {service.desc}
                </p>

                <div className="flex items-center gap-1 text-xs font-semibold text-[#2563eb] opacity-0 transition-all duration-300 group-hover:opacity-100">
                  Learn more
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                {/* Bottom glow on hover */}
                <div className="absolute -bottom-6 left-1/2 h-12 w-3/4 -translate-x-1/2 rounded-full bg-[#2563eb]/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              </a>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
