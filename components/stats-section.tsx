"use client"

import { Building2, Lightbulb, SmilePlus, Globe } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { CountUp } from "./animated-text"

const stats = [
  {
    number: 30,
    suffix: "+",
    label: "Industries We Cater",
    icon: Building2,
    gradient: "from-[#2563eb] to-[#3b82f6]",
  },
  {
    number: 1000,
    suffix: "+",
    label: "Solutions Provided",
    icon: Lightbulb,
    gradient: "from-[#7c3aed] to-[#8b5cf6]",
  },
  {
    number: 100,
    suffix: "%",
    label: "Happy Clients",
    icon: SmilePlus,
    gradient: "from-[#22c55e] to-[#4ade80]",
  },
  {
    number: 6,
    suffix: "",
    label: "Global Offices",
    icon: Globe,
    gradient: "from-[#06b6d4] to-[#22d3ee]",
  },
]

export function StatsSection() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-secondary py-20 lg:py-24"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, #2563eb 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-8 text-center transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Top glow */}
              <div
                className={`absolute left-1/2 top-0 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br ${stat.gradient} opacity-10 blur-2xl transition-opacity duration-500 group-hover:opacity-25`}
              />

              {/* Icon */}
              <div
                className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.gradient} text-[#ffffff] shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl`}
              >
                <stat.icon className="h-7 w-7" />
              </div>

              {/* Number */}
              <h3 className="mb-2 text-4xl font-black text-primary lg:text-5xl">
                <CountUp
                  target={stat.number}
                  suffix={stat.suffix}
                  shouldAnimate={isVisible}
                  duration={2500}
                />
              </h3>

              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </p>

              {/* Bottom accent on hover */}
              <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#2563eb] to-[#3b82f6] transition-transform duration-500 group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
