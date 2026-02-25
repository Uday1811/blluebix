"use client"

import { useState } from "react"
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const testimonials = [
  {
    text: "Partnership with Bluebix has been amazing. Their professionalism and management skills are exceptional. We thank the team members for their effort.",
    name: "Harley Klien",
    role: "CEO, Abacus Inc",
    rating: 5,
  },
  {
    text: "We have been using Bluebix staffing services for the past 10 years. Their expertise in placement has been very good. We highly recommend their services.",
    name: "Sarah Johnson",
    role: "HR Director",
    rating: 5,
  },
  {
    text: "Bluebix is an excellent aid for all our staffing needs. We have been constantly using their temporary staffing services from past 5 years.",
    name: "Michael Chen",
    role: "Operations Manager",
    rating: 5,
  },
  {
    text: "We have partnered with Bluebix just a year back for recruitment purpose, and we are happy about our decision. Their courteous and prompt service is appreciated.",
    name: "Emily Roberts",
    role: "VP of Talent",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const [active, setActive] = useState(0)

  const next = () => setActive((a) => (a + 1) % testimonials.length)
  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)

  return (
    <section ref={ref} className="relative overflow-hidden bg-card py-24 lg:py-32">
      {/* Background */}
      <div className="absolute left-0 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563eb]/3 blur-[120px]" />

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
              Testimonials
            </span>
          </div>
          <h2 className="mb-5 text-3xl font-black text-primary lg:text-5xl text-balance">
            What Our Clients{" "}
            <span className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] bg-clip-text text-transparent">
              Say
            </span>
          </h2>
        </div>

        {/* Featured testimonial */}
        <div
          className={`relative mx-auto mb-12 max-w-3xl transition-all delay-200 duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-gradient-to-br from-background to-secondary p-10 shadow-2xl lg:p-14">
            {/* Large quote icon */}
            <div className="absolute right-8 top-8 opacity-5">
              <Quote className="h-32 w-32 text-[#2563eb]" />
            </div>

            {/* Stars */}
            <div className="mb-6 flex gap-1 text-[#fbbf24]">
              {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>

            {/* Quote text */}
            <blockquote className="relative mb-8 text-xl font-medium leading-relaxed text-primary lg:text-2xl">
              {`"${testimonials[active].text}"`}
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#3b82f6] text-lg font-black text-[#ffffff] shadow-lg">
                {testimonials[active].name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <p className="text-base font-bold text-primary">
                  {testimonials[active].name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonials[active].role}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="absolute bottom-10 right-10 flex items-center gap-2 lg:bottom-14 lg:right-14">
              <button
                onClick={prev}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-all hover:border-[#2563eb]/30 hover:text-[#2563eb]"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={next}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-[#ffffff] transition-all hover:shadow-lg hover:shadow-[#2563eb]/30"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Dots indicator */}
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === active
                    ? "w-8 bg-gradient-to-r from-[#2563eb] to-[#3b82f6]"
                    : "w-2 bg-border hover:bg-muted-foreground"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Mini cards row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActive(i)}
              className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500 ${
                i === active
                  ? "border-[#2563eb]/30 bg-[#2563eb]/5 shadow-lg"
                  : "border-border/50 bg-background hover:border-[#2563eb]/20 hover:shadow-md"
              } ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 100 + 400}ms` }}
            >
              <div className="mb-3 flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl text-xs font-bold text-[#ffffff] transition-all ${
                    i === active
                      ? "bg-gradient-to-br from-[#2563eb] to-[#3b82f6]"
                      : "bg-[#94a3b8]"
                  }`}
                >
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-xs font-bold text-primary">{t.name}</p>
                  <p className="text-[0.65rem] text-muted-foreground">{t.role}</p>
                </div>
              </div>
              <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                {t.text}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
