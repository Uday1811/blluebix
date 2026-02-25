"use client"

import Image from "next/image"
import { Eye, Target, Heart, ArrowRight, TrendingUp, Users } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { TiltCard } from "./tilt-card"

const BLUEBIX_BASE = "https://www.bluebixinc.com"

const values = [
  {
    icon: Eye,
    title: "Vision",
    description:
      "Our vision is to become the go-to place for all your recruitment needs.",
    gradient: "from-[#2563eb] to-[#3b82f6]",
  },
  {
    icon: Target,
    title: "Mission",
    description:
      "Our mission is to serve you with top-talent to accelerate your growth.",
    gradient: "from-[#7c3aed] to-[#8b5cf6]",
  },
  {
    icon: Heart,
    title: "Core Values",
    description:
      "Our core values show how deeply we are committed to your success.",
    gradient: "from-[#06b6d4] to-[#22d3ee]",
  },
]

export function AboutSection() {
  const { ref, isVisible } = useScrollAnimation(0.15)

  return (
    <section ref={ref} className="relative overflow-hidden bg-secondary py-24 lg:py-32">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 h-[600px] w-[600px] -translate-y-1/3 translate-x-1/3 rounded-full bg-[#2563eb]/3 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/3 translate-y-1/3 rounded-full bg-[#7c3aed]/3 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
            }`}
          >
            <div className="relative">
              {/* Glow behind image */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#2563eb]/15 to-[#7c3aed]/15 blur-2xl" />

              <div className="relative overflow-hidden rounded-3xl border border-border/50 shadow-2xl">
                <Image
                  src="/images/about-team.jpg"
                  alt="Business professionals discussing strategy in a meeting"
                  width={600}
                  height={450}
                  className="h-auto w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a3b]/30 to-transparent" />
              </div>

              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-4 rounded-2xl border border-border/50 bg-card/95 p-5 shadow-2xl backdrop-blur-sm md:-bottom-8 md:-right-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#22c55e] to-[#16a34a]">
                    <TrendingUp className="h-6 w-6 text-[#ffffff]" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-primary">98%</p>
                    <p className="text-xs font-semibold text-muted-foreground">
                      Client Retention
                    </p>
                  </div>
                </div>
              </div>

              {/* Top-left floating card */}
              <div className="absolute -left-4 -top-4 rounded-2xl border border-border/50 bg-card/95 p-4 shadow-2xl backdrop-blur-sm md:-left-6 md:-top-6">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-[#2563eb]" />
                  <span className="text-sm font-bold text-primary">1000+ Placements</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div
            className={`transition-all delay-300 duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
            }`}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#2563eb]/5 px-4 py-2">
              <div className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb]">
                About BlueBix
              </span>
            </div>

            <h2 className="mb-6 text-3xl font-black leading-tight text-primary lg:text-5xl text-balance">
              We are one of the{" "}
              <span className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] bg-clip-text text-transparent">
                leading recruitment
              </span>{" "}
              and staffing company
            </h2>

            <p className="mb-10 text-base leading-relaxed text-muted-foreground lg:text-lg">
              Bluebix offers cost effective and sustainable solutions to
              companies enhancing their growth strategy. At the same time, we
              excel in enriching the lives of people by actively participating
              in their career growth trajectory.
            </p>

            {/* Values cards */}
            <div className="flex flex-col gap-4">
              {values.map((v, i) => (
                <TiltCard
                  key={v.title}
                  className="rounded-2xl"
                  glareColor={
                    i === 0
                      ? "rgba(37,99,235,0.1)"
                      : i === 1
                        ? "rgba(124,58,237,0.1)"
                        : "rgba(6,182,212,0.1)"
                  }
                >
                  <div className="group flex items-start gap-5 rounded-2xl border border-border/50 bg-card p-5 transition-all duration-500 hover:border-[#2563eb]/20 hover:shadow-xl">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${v.gradient} text-[#ffffff] shadow-lg transition-transform duration-500 group-hover:scale-110`}
                    >
                      <v.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="mb-1 text-sm font-bold text-primary">
                        {v.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {v.description}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>

            <a
              href={`${BLUEBIX_BASE}/about`}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-8 py-4 text-sm font-bold text-[#ffffff] shadow-xl shadow-[#2563eb]/20 transition-all duration-500 hover:shadow-2xl hover:shadow-[#2563eb]/30"
            >
              Know More About Us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
