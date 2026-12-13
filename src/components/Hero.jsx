import { ArrowRight, Instagram, Clock, Users, Compass, Sparkles } from 'lucide-react'

const TRUST_PILLARS = [
  {
    icon: Clock,
    title: '1-Hour Live Sessions',
    detail: 'Focused daily practice with zero filler.',
  },
  {
    icon: Users,
    title: 'Max 5 Students / Batch',
    detail: 'Small groups so everyone speaks.',
  },
  {
    icon: Compass,
    title: 'Tailored Study Roadmaps',
    detail: 'Plans built around your baseline.',
  },
  {
    icon: Sparkles,
    title: 'Free Trial Class',
    detail: 'Experience a session before enrolling.',
  },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
      {/* Top-right official berry monstera leaf motif matching the brand posters */}
      <img
        src="/vasuki-leaf.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-2 h-20 w-20 object-contain select-none sm:-top-6 sm:-right-6 sm:h-48 sm:w-48 lg:h-60 lg:w-60"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Brand Logo & Identity Header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#A23B68] px-4 py-1.5 text-xs font-bold tracking-wider text-white uppercase shadow-xs">
            Online Classes
          </div>

          <img
            src="/vasuki-hero-logo.png"
            alt="VASUKI Spoken English & IELTS"
            className="mt-6 h-24 w-auto object-contain sm:h-28"
          />

          <h1 className="font-poster mt-6 text-3xl leading-[1.12] font-bold tracking-tight text-[#2B2B45] sm:text-5xl">
            Speak With Confidence.{' '}
            <span className="text-[#A23B68]">Hit Your Target Band.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#2B2B45]/78 sm:text-lg">
            VASUKI replaces overcrowded, passive lectures with interactive 1-hour live online
            classes capped at{' '}
            <strong className="font-semibold text-[#2B2B45]">5 students per batch</strong>.
            Build natural fluency, sharpen your IELTS strategy, and get instant guidance every
            session.
          </p>

          {/* Dual CTAs */}
          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3.5 sm:w-auto sm:flex-row sm:items-center">
            <a
              href="#book-demo"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2B2B45] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1e1e32] hover:shadow-md"
            >
              Book a Free Demo Class
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="https://instagram.com/vasuki_learning"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2B2B45]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#2B2B45] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A23B68]/40 hover:bg-[#E3C5D2]/30 hover:text-[#A23B68]"
            >
              <Instagram className="h-4 w-4 text-[#A23B68]" />
              Follow @vasuki_learning
            </a>
          </div>
        </div>

        {/* Signature Poster Stacked Pill-on-Navy Cards + Callout */}
        <div className="mx-auto mt-14 max-w-4xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Card 1: Services Covered */}
            <div className="relative pt-5">
              <div className="absolute top-0 left-1/2 z-10 -translate-x-1/2 rounded-xl bg-[#A23B68] px-5 py-2 text-center text-xs font-bold tracking-wide whitespace-nowrap text-white shadow-sm">
                Services Covered
              </div>
              <div className="h-full rounded-2xl bg-[#2B2B45] px-7 pt-9 pb-7 text-white shadow-md">
                <ul className="space-y-3 text-sm font-medium text-white/95">
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E3C5D2]" />
                    English Communication
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E3C5D2]" />
                    IELTS (Academic &amp; General)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E3C5D2]" />
                    SOP Writing
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E3C5D2]" />
                    Interview Preparation
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 2: Batch Features */}
            <div className="relative pt-5">
              <div className="absolute top-0 left-1/2 z-10 -translate-x-1/2 rounded-xl bg-[#A23B68] px-5 py-2 text-center text-xs font-bold tracking-wide whitespace-nowrap text-white shadow-sm">
                Batch Features
              </div>
              <div className="h-full rounded-2xl bg-[#2B2B45] px-7 pt-9 pb-7 text-white shadow-md">
                <ul className="space-y-3 text-sm font-medium text-white/95">
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E3C5D2]" />
                    Interactive Sessions
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E3C5D2]" />
                    Max 5 students / batch
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E3C5D2]" />
                    Personalised feedback
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E3C5D2]" />
                    Instant Guidance
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* White rounded callout card directly inspired by the poster */}
          <div className="mt-5 rounded-2xl border border-[#2B2B45]/10 bg-white px-6 py-4 text-center shadow-sm">
            <p className="text-sm font-semibold leading-relaxed text-[#2B2B45]">
              &ldquo;Generic plans get generic results. Let&apos;s look at your specific
              weaknesses and map out your personalized study plan.&rdquo;
            </p>
          </div>
        </div>

        {/* 4-Column Trust Bar */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-3.5 rounded-2xl border border-[#2B2B45]/10 bg-white/95 p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A23B68]/30"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E3C5D2]/50 text-[#A23B68]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-bold text-[#2B2B45]">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#2B2B45]/68">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

