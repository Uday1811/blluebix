"use client"

import { useEffect, useState } from "react"
import { ArrowRight, MapPin, Star, CheckCircle2 } from "lucide-react"
import Image from "next/image"
import { ParticleField } from "./particle-field"
import { Typewriter } from "./animated-text"
import { MagneticButton } from "./magnetic-button"

const BLUEBIX_BASE = "https://www.bluebixinc.com"

const locations = [
  { name: "USA", flag: "us" },
  { name: "CANADA", flag: "ca" },
  { name: "INDIA", flag: "in" },
]

const features = [
  "Expert Recruiters",
  "30+ Industries",
  "Global Presence",
  "24/7 Support",
]

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#050d1f] via-[#0b1a3b] to-[#122250]">
      {/* Particle background */}
      <ParticleField color="rgba(59,130,246,0.5)" count={60} />

      {/* Animated gradient orbs */}
      <div className="absolute left-1/4 top-1/4 h-[500px] w-[500px] animate-pulse rounded-full bg-[#2563eb]/8 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/3 h-[400px] w-[400px] rounded-full bg-[#7c3aed]/6 blur-[100px]" style={{ animationDelay: "2s", animationDuration: "4s" }} />
      <div className="absolute right-1/4 top-1/2 h-[300px] w-[300px] animate-pulse rounded-full bg-[#06b6d4]/6 blur-[80px]" style={{ animationDelay: "1s", animationDuration: "5s" }} />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050d1f_80%)] opacity-40" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-32 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:pb-28 lg:pt-40">
        {/* Left content */}
        <div>
          {/* Location badges with animation */}
          <div
            className={`mb-8 flex flex-wrap items-center gap-3 transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
          >
            {locations.map((loc, i) => (
              <span
                key={loc.name}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2563eb]/30 bg-[#2563eb]/10 px-4 py-1.5 text-xs font-bold tracking-wider text-[#60a5fa] backdrop-blur-sm"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <MapPin className="h-3 w-3" />
                {loc.name}
              </span>
            ))}
            <div className="h-6 w-px bg-[#ffffff]/10" />
            <span className="flex items-center gap-1 text-xs font-semibold text-[#fbbf24]">
              <Star className="h-3 w-3 fill-current" />
              4.9 Rating
            </span>
          </div>

          {/* Headline */}
          <h1
            className={`mb-4 text-4xl font-black leading-[1.1] tracking-tight text-[#ffffff] transition-all delay-200 duration-1000 sm:text-5xl md:text-6xl lg:text-7xl ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
          >
            <span className="block">Fuel Your</span>
            <span className="block bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#93c5fd] bg-clip-text text-transparent">
              <Typewriter words={["Future", "Growth", "Success", "Career"]} />
            </span>
          </h1>

          <p
            className={`mb-8 max-w-lg text-lg leading-relaxed text-[#94a3b8] transition-all delay-400 duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
          >
            Bluebix staffing solutions brings together the job seekers
            aspirations and the employer{"'"}s talent needs onto one platform,
            facilitating connections leading to thriving careers and successful
            businesses.
          </p>

          {/* Feature pills */}
          <div
            className={`mb-10 flex flex-wrap gap-3 transition-all delay-500 duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
          >
            {features.map((f) => (
              <span
                key={f}
                className="flex items-center gap-1.5 rounded-full bg-[#ffffff]/5 px-4 py-2 text-xs font-semibold text-[#c8d6e5] backdrop-blur-sm"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#22c55e]" />
                {f}
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div
            className={`flex flex-wrap items-center gap-4 transition-all delay-[600ms] duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
          >
            <MagneticButton
              href={BLUEBIX_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-8 py-4 text-sm font-bold text-[#ffffff] shadow-2xl shadow-[#2563eb]/25"
            >
              <span className="relative z-10 flex items-center gap-2">
                Visit Our Website
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#3b82f6] to-[#60a5fa] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] opacity-30 blur-lg transition-all duration-500 group-hover:opacity-50 group-hover:blur-xl" />
            </MagneticButton>

            <MagneticButton
              href={`${BLUEBIX_BASE}/about`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#ffffff]/15 px-8 py-4 text-sm font-bold text-[#ffffff] backdrop-blur-sm transition-all duration-500 hover:border-[#3b82f6]/50 hover:bg-[#ffffff]/5"
            >
              Learn More
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#2563eb]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </MagneticButton>
          </div>

          {/* Stats row */}
          <div
            className={`mt-14 flex items-center gap-10 transition-all delay-[800ms] duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
          >
            {[
              { val: "30+", label: "Industries" },
              { val: "1000+", label: "Solutions" },
              { val: "100%", label: "Satisfaction" },
            ].map((s, i) => (
              <div key={s.label} className="flex flex-col">
                <span className="text-3xl font-black text-[#ffffff] md:text-4xl">
                  {s.val}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#64748b]">
                  {s.label}
                </span>
                {i < 2 && (
                  <div className="absolute ml-20 hidden h-8 w-px bg-gradient-to-b from-transparent via-[#334155] to-transparent md:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div
          className={`relative transition-all delay-500 duration-1000 ${isVisible ? "translate-y-0 opacity-100 scale-100" : "translate-y-12 opacity-0 scale-95"
            }`}
        >
          {/* Main image with glow */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#2563eb]/20 to-[#7c3aed]/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-[#ffffff]/10 shadow-2xl">
              <Image
                src="/images/hero-team.jpg"
                alt="Business professionals working together at a meeting table"
                width={700}
                height={500}
                className="h-auto w-full object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050d1f]/60 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#2563eb]/10 to-transparent" />
            </div>
          </div>





          {/* Decorative rings */}
          <div className="absolute -right-10 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full border border-[#2563eb]/10" />
          <div className="absolute -right-16 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full border border-[#2563eb]/5" />
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full" preserveAspectRatio="none">
          <path
            d="M0,48 C360,80 720,16 1080,48 C1260,64 1380,56 1440,48 L1440,80 L0,80 Z"
            fill="oklch(0.96 0.01 240)"
          />
        </svg>
      </div>
    </section>
  )
}
