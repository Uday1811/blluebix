"use client"

import { useState, useEffect } from "react"
import { Menu, X, ChevronRight } from "lucide-react"

const BLUEBIX_BASE = "https://www.bluebixinc.com"

const navLinks = [
  { label: "Home", href: BLUEBIX_BASE },
  { label: "About", href: `${BLUEBIX_BASE}/about` },
  { label: "Services", href: `${BLUEBIX_BASE}/#services` },
  { label: "Industries", href: `${BLUEBIX_BASE}/#industries` },
  { label: "Contact", href: `${BLUEBIX_BASE}/#Contact` },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${scrolled
        ? "border-b border-gray-200 bg-white py-1 shadow-md"
        : "bg-white py-0 border-b border-gray-100"
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo — enlarged with whitespace-crop */}
        <a
          href={BLUEBIX_BASE}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center"
        >
          <div className="relative h-16 w-48 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/bluebix-logo.png"
              alt="BlueBix Staffing Solutions"
              className="absolute h-[210%] w-[210%] -translate-x-[24%] -translate-y-[24%] object-contain transition-opacity duration-300 group-hover:opacity-85"
            />
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-lg px-4 py-2 text-sm font-semibold text-[#1e3a5f] transition-colors duration-300 hover:text-[#f97316]"
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(-1)}
            >
              <span className="relative z-10">{link.label}</span>
              <div
                className={`absolute inset-0 rounded-lg bg-[#f97316]/10 transition-all duration-300 ${activeIndex === i ? "scale-100 opacity-100" : "scale-95 opacity-0"
                  }`}
              />
              <div
                className={`absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#f97316] to-transparent transition-all duration-300 ${activeIndex === i ? "w-3/4 opacity-100" : "w-0 opacity-0"
                  }`}
              />
            </a>
          ))}

          {/* Get Started — orange gradient */}
          <a
            href={BLUEBIX_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative ml-4 overflow-hidden rounded-full bg-gradient-to-r from-[#ea580c] to-[#f97316] px-6 py-2.5 text-sm font-bold text-[#ffffff] shadow-lg shadow-[#f97316]/25 transition-all duration-300 hover:shadow-[#f97316]/40 hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-1">
              Get Started
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#f97316] to-[#fb923c] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#f97316]/40 text-[#1e3a5f] transition-all duration-300 hover:bg-[#f97316]/10 lg:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="border-t border-gray-200 bg-white px-6 py-6 shadow-md">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl px-4 py-3 text-sm font-semibold text-[#1e3a5f] transition-all duration-300 hover:bg-[#f97316]/10 hover:text-[#f97316]"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={BLUEBIX_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 rounded-full bg-gradient-to-r from-[#ea580c] to-[#f97316] px-5 py-3 text-center text-sm font-bold text-[#ffffff] shadow-lg shadow-[#f97316]/20"
            >
              Get Started
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
