import { useState } from 'react'
import { Menu, X, ArrowUpRight, Calculator } from 'lucide-react'
import { VasukiLogo } from './BrandElements'

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Mentor', href: '#mentor' },
  { label: 'Daily Vocab', href: '#daily-vocab' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#2B2B45]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <VasukiLogo />

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#2B2B45]/80 transition-colors hover:text-[#A23B68]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Dual CTAs */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href="#band-calculator"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#2B2B45]/15 bg-[#F6EBF0]/70 px-4 py-2 text-sm font-semibold text-[#2B2B45] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A23B68]/40 hover:bg-[#E3C5D2]/60 hover:text-[#A23B68]"
          >
            <Calculator className="h-4 w-4 text-[#A23B68]" />
            Band Score Calculator
          </a>
          <a
            href="#book-demo"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#A23B68] px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8c3158] hover:shadow-md"
          >
            Free Demo Class
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2B2B45]/12 text-[#2B2B45] transition-colors hover:bg-[#E3C5D2]/40 md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#2B2B45]/10 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#2B2B45] transition-colors hover:bg-[#E3C5D2]/40 hover:text-[#A23B68]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#band-calculator"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#2B2B45]/15 bg-[#F6EBF0]/70 px-5 py-2.5 text-sm font-semibold text-[#2B2B45]"
            >
              <Calculator className="h-4 w-4 text-[#A23B68]" />
              Band Calculator
            </a>
            <a
              href="#book-demo"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#A23B68] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Free Demo Class
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
