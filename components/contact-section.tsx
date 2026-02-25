"use client"

import { MapPin, Mail, Phone, ArrowRight, Globe } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { TiltCard } from "./tilt-card"

const BLUEBIX_BASE = "https://www.bluebixinc.com"

const offices = [
  {
    city: "New York",
    country: "USA",
    address: "140 Broadway, 46th Floor, Manhattan, New York, 10005",
    email: "info@bluebixinc.com",
    phone: "+1 888 777 0933",
    flag: "us",
  },
  {
    city: "Boston",
    country: "USA",
    address: "800 Boylston Street, 16th Floor, Boston, MA, 02199",
    email: "info@bluebixinc.com",
    phone: "+1 (862) 401-1118",
    flag: "us",
  },
  {
    city: "Plano",
    country: "USA",
    address: "5830 Granite Pkwy STE 100, Plano, TX 75024",
    email: "info@bluebixinc.com",
    phone: "+1 888 777 0933",
    flag: "us",
  },
  {
    city: "Toronto",
    country: "Canada",
    address: "100 King Street West, Suite 5600, Toronto, ON, M5X 1C9",
    email: "info@bluebixinc.com",
    phone: "+1 888 777 0933",
    flag: "ca",
  },
  {
    city: "Hamilton",
    country: "Canada",
    address: "21 King Street West, 5th Floor, Hamilton, ON, L8P 4W7",
    email: "info@bluebixinc.com",
    phone: "+1 888 777 0933",
    flag: "ca",
  },
  {
    city: "Hyderabad",
    country: "India",
    address: "DMR Corporate, 1st Floor, Kavuri Hills Rd, Madhapur, 500033",
    email: "info@bluebixinc.com",
    phone: "+91 8977903100",
    flag: "in",
  },
]

export function ContactSection() {
  const { ref, isVisible } = useScrollAnimation(0.05)

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-secondary py-24 lg:py-32"
      id="contact"
    >
      {/* Background */}
      <div className="absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/4 translate-x-1/4 rounded-full bg-[#2563eb]/3 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          className={`mb-20 text-center transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#2563eb]/5 px-4 py-2">
            <Globe className="h-3.5 w-3.5 text-[#2563eb]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb]">
              Global Presence
            </span>
          </div>
          <h2 className="mb-5 text-3xl font-black text-primary lg:text-5xl text-balance">
            Our{" "}
            <span className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] bg-clip-text text-transparent">
              Offices
            </span>{" "}
            Worldwide
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground lg:text-lg">
            Reach out to our global offices for staffing solutions tailored to
            your needs.
          </p>
        </div>

        {/* Offices Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offices.map((office, i) => (
            <TiltCard
              key={office.city}
              className={`rounded-2xl transition-all duration-700 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              glareColor="rgba(37,99,235,0.06)"
            >
              <a
                href={`${BLUEBIX_BASE}/#Contact`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-card p-7 transition-all duration-500 hover:border-[#2563eb]/20 hover:shadow-2xl"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Top accent */}
                <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#2563eb] to-[#3b82f6] transition-transform duration-500 group-hover:scale-x-100" />

                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#3b82f6] text-[#ffffff] shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-primary">
                        {office.city}
                      </h4>
                      <p className="text-xs font-semibold text-muted-foreground">
                        {office.country}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {office.address}
                </p>

                <div className="flex flex-col gap-3 border-t border-border/50 pt-5">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground transition-colors group-hover:text-primary">
                    <Mail className="h-4 w-4 text-[#2563eb]" />
                    {office.email}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground transition-colors group-hover:text-primary">
                    <Phone className="h-4 w-4 text-[#2563eb]" />
                    {office.phone}
                  </div>
                </div>
              </a>
            </TiltCard>
          ))}
        </div>

        {/* CTA banner */}
        <div
          className={`relative mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-[#0b1a3b] to-[#122250] p-10 text-center shadow-2xl transition-all delay-300 duration-1000 lg:p-14 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute left-1/4 top-1/4 h-40 w-40 rounded-full bg-[#2563eb] blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 h-40 w-40 rounded-full bg-[#7c3aed] blur-3xl" />
          </div>

          <h3 className="relative mb-4 text-2xl font-black text-[#ffffff] lg:text-3xl">
            Ready to Transform Your Workforce?
          </h3>
          <p className="relative mb-8 text-base text-[#94a3b8]">
            Let us help you find the perfect talent for your organization.
          </p>
          <a
            href={`${BLUEBIX_BASE}/#Contact`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-10 py-4 text-sm font-bold text-[#ffffff] shadow-2xl shadow-[#2563eb]/25 transition-all duration-500 hover:shadow-[#2563eb]/40"
          >
            <span className="relative z-10 flex items-center gap-2">
              Contact Us Today
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#3b82f6] to-[#60a5fa] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </a>
        </div>
      </div>
    </section>
  )
}
