import {
  Linkedin,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"

const BLUEBIX_BASE = "https://www.bluebixinc.com"

const quickLinks = [
  { label: "Home", href: BLUEBIX_BASE },
  { label: "About", href: `${BLUEBIX_BASE}/about` },
  { label: "Diversity", href: `${BLUEBIX_BASE}/diversity` },
  { label: "Privacy Policy", href: `${BLUEBIX_BASE}/privacy` },
  { label: "Site Map", href: `${BLUEBIX_BASE}/sitemap` },
]

const workforceLinks = [
  { label: "Temporary Services", href: BLUEBIX_BASE },
  { label: "Payroll Services", href: BLUEBIX_BASE },
  { label: "Offshore Services", href: BLUEBIX_BASE },
  { label: "Direct Services", href: BLUEBIX_BASE },
  { label: "RPO Services", href: BLUEBIX_BASE },
  { label: "IT Managed Services", href: BLUEBIX_BASE },
]

const industryLinks = [
  { label: "Construction", href: BLUEBIX_BASE },
  { label: "Manufacturing", href: BLUEBIX_BASE },
  { label: "C-Suite", href: BLUEBIX_BASE },
  { label: "IT", href: BLUEBIX_BASE },
  { label: "Engineering", href: BLUEBIX_BASE },
  { label: "View All", href: BLUEBIX_BASE },
]

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: BLUEBIX_BASE },
  { icon: Instagram, label: "Instagram", href: BLUEBIX_BASE },
  { icon: Youtube, label: "YouTube", href: BLUEBIX_BASE },
  { icon: Linkedin, label: "LinkedIn", href: BLUEBIX_BASE },
  { icon: Twitter, label: "Twitter", href: BLUEBIX_BASE },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white border-t border-gray-200">
      {/* Top decorative line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#f97316]/40 to-transparent hidden" />

      {/* Background orbs - subtle on white */}
      <div className="absolute bottom-0 left-1/4 h-[300px] w-[300px] rounded-full bg-[#f97316]/[0.03] blur-[100px]" />
      <div className="absolute top-20 right-1/4 h-[200px] w-[200px] rounded-full bg-[#1d4ed8]/[0.03] blur-[80px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* About - spans 2 cols */}
          <div className="lg:col-span-2">
            <a
              href={BLUEBIX_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="group mb-4 flex items-center"
            >
              <div className="relative h-16 w-52 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/bluebix-logo.png"
                  alt="BlueBix Staffing Solutions"
                  className="absolute h-[210%] w-[210%] -translate-x-[24%] -translate-y-[24%] object-contain transition-opacity duration-300 group-hover:opacity-85"
                />
              </div>
            </a>

            <p className="mb-6 max-w-sm text-sm leading-relaxed text-[#475569]">
              Bluebix is a next generation staffing solution provider serving
              30+ industries including IT, Construction, Engineering, Manufacturing,
              Healthcare, and more.
            </p>

            {/* Contact details */}
            <div className="mb-6 flex flex-col gap-3">
              <a
                href={`mailto:info@bluebixinc.com`}
                className="group flex items-center gap-3 text-sm text-[#475569] transition-colors hover:text-[#f97316]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50">
                  <Mail className="h-3.5 w-3.5 text-[#60a5fa]" />
                </div>
                info@bluebixinc.com
              </a>
              <a
                href="tel:+18887770933"
                className="group flex items-center gap-3 text-sm text-[#475569] transition-colors hover:text-[#f97316]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50">
                  <Phone className="h-3.5 w-3.5 text-[#60a5fa]" />
                </div>
                +1 888 777 0933
              </a>
              <a
                href={BLUEBIX_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-sm text-[#475569] transition-colors hover:text-[#f97316]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50">
                  <MapPin className="h-3.5 w-3.5 text-[#60a5fa]" />
                </div>
                New York, USA (HQ)
              </a>
            </div>

            {/* Social links */}
            <div className="flex gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-[#475569] transition-all duration-300 hover:-translate-y-1 hover:border-[#f97316]/40 hover:bg-[#f97316]/10 hover:text-[#f97316] hover:shadow-lg hover:shadow-[#f97316]/10"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-[#1e3a5f]">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1 text-sm text-[#475569] transition-colors hover:text-[#f97316]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Workforce */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-[#1e3a5f]">
              Workforce
            </h3>
            <ul className="flex flex-col gap-3">
              {workforceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1 text-sm text-[#475569] transition-colors hover:text-[#f97316]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-[#1e3a5f]">
              Industries
            </h3>
            <ul className="flex flex-col gap-3">
              {industryLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1 text-sm text-[#475569] transition-colors hover:text-[#f97316]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-[#64748b] md:flex-row lg:px-8">
          <p>
            {"© 2025 BlueBix Inc. All rights reserved."}
          </p>
          <a
            href={BLUEBIX_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1 text-[#f97316] transition-colors hover:text-[#ffffff]"
          >
            www.bluebixinc.com
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
