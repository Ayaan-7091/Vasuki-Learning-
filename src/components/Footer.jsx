import { Instagram, Mail } from 'lucide-react'
import { VasukiLogo } from './BrandElements'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <>
      {/* Signature Poster Stacked Schedule Bars */}
      <div className="w-full">
        <div className="bg-[#A23B68] text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-sm font-bold sm:px-6 lg:px-8">
            <span>Daily Classes</span>
            <span>Monday – Friday</span>
          </div>
        </div>
        <div className="bg-[#363656] text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-sm font-bold sm:px-6 lg:px-8">
            <span>Weekend Classes For Working Professionals</span>
            <span>Saturday – Sunday</span>
          </div>
        </div>
      </div>

      <footer className="border-t border-white/10 bg-[#2B2B45] text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <VasukiLogo dark />

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/90"
            aria-label="Footer"
          >
            <a href="#programs" className="transition-colors hover:text-white">
              Programs
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-white">
              How It Works
            </a>
            <a href="#mentor" className="transition-colors hover:text-white">
              Mentor
            </a>
            <a href="#daily-vocab" className="transition-colors hover:text-white">
              Daily Vocab
            </a>
            <a href="#book-demo" className="transition-colors hover:text-white">
              Book Free Demo
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href="https://instagram.com/vasuki_learning"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/25"
            >
              <Instagram className="h-3.5 w-3.5" />
              @vasuki_learning
            </a>
            <a
              href="mailto:vasukilearning.contact@gmail.com"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-white/95 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              vasukilearning.contact@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/20 pt-6 text-center text-xs text-white/80 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>© {year} VASUKI Learning. All rights reserved.</p>
          <p className="mt-1 sm:mt-0">
            Live 1-Hour Online Classes · Spoken English · IELTS · SOP · Interview Prep
          </p>
        </div>
      </div>
    </footer>
    </>
  )
}
