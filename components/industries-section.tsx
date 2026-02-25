"use client"

import {
  Building2,
  Truck,
  ShoppingCart,
  FlaskConical,
  Zap,
  Landmark,
  Share2,
  Monitor,
  Factory,
  Crown,
  Building,
  Wrench,
  Newspaper,
} from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const BLUEBIX_BASE = "https://www.bluebixinc.com"

const industries = [
  { icon: Building2, title: "Construction", color: "#f59e0b" },
  { icon: Truck, title: "Transportation", color: "#06b6d4" },
  { icon: ShoppingCart, title: "Consumer", color: "#ec4899" },
  { icon: FlaskConical, title: "Life Science", color: "#22c55e" },
  { icon: Zap, title: "Energy", color: "#f97316" },
  { icon: Landmark, title: "BSFI", color: "#8b5cf6" },
  { icon: Share2, title: "Outsourcing", color: "#14b8a6" },
  { icon: Monitor, title: "IT", color: "#2563eb" },
  { icon: Factory, title: "Manufacturing", color: "#ef4444" },
  { icon: Crown, title: "C-Suite", color: "#d97706" },
  { icon: Building, title: "Government", color: "#6366f1" },
  { icon: Wrench, title: "Engineering", color: "#0ea5e9" },
  { icon: Newspaper, title: "Media", color: "#f43f5e" },
]

export function IndustriesSection() {
  const { ref, isVisible } = useScrollAnimation(0.05)

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-br from-[#050d1f] via-[#0b1a3b] to-[#122250] py-24 lg:py-32"
      id="industries"
    >
      {/* Decorative orbs */}
      <div className="absolute left-1/4 top-0 h-[400px] w-[400px] rounded-full bg-[#2563eb]/5 blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-[#7c3aed]/5 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          className={`mb-20 text-center transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2563eb]/30 bg-[#2563eb]/10 px-4 py-2">
            <div className="h-1.5 w-1.5 rounded-full bg-[#60a5fa]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#60a5fa]">
              Industries
            </span>
          </div>
          <h2 className="mb-5 text-3xl font-black text-[#ffffff] lg:text-5xl text-balance">
            Industries We{" "}
            <span className="bg-gradient-to-r from-[#3b82f6] to-[#60a5fa] bg-clip-text text-transparent">
              Serve
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-[#94a3b8] lg:text-lg">
            Delivering specialized workforce and consulting solutions across
            diverse industry sectors worldwide.
          </p>
        </div>

        {/* Hexagonal-style grid */}
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {industries.map((ind, i) => (
            <a
              key={ind.title}
              href={`${BLUEBIX_BASE}/#industries`}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative overflow-hidden rounded-2xl border border-[#ffffff]/5 bg-[#ffffff]/[0.03] p-6 backdrop-blur-sm transition-all duration-700 hover:-translate-y-2 hover:border-[#ffffff]/15 hover:bg-[#ffffff]/[0.06] hover:shadow-2xl ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {/* Glow effect on hover */}
              <div
                className="absolute -inset-2 rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-20"
                style={{ backgroundColor: ind.color }}
              />

              {/* Icon */}
              <div
                className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 group-hover:scale-110"
                style={{ backgroundColor: `${ind.color}15` }}
              >
                <ind.icon className="h-6 w-6" style={{ color: ind.color }} />
              </div>

              <h4 className="relative text-sm font-bold text-[#e2e8f0] transition-colors group-hover:text-[#ffffff]">
                {ind.title}
              </h4>

              {/* Bottom line */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: ind.color }}
              />
            </a>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-16 text-center transition-all delay-500 duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <a
            href={BLUEBIX_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-[#ffffff]/15 bg-[#ffffff]/5 px-8 py-4 text-sm font-bold text-[#ffffff] backdrop-blur-sm transition-all duration-500 hover:border-[#3b82f6]/50 hover:bg-[#2563eb]/10 hover:shadow-lg hover:shadow-[#2563eb]/10"
          >
            Explore All Industries
            <span className="transition-transform group-hover:translate-x-1">
              {"->"}
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
