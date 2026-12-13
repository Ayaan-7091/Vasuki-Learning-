import { Award, Users, Target, ArrowRight } from 'lucide-react'

const MENTOR_HIGHLIGHTS = [
  {
    icon: Award,
    title: 'Years of Experience',
    detail: 'Extensive hands-on coaching across IELTS, Spoken English, SOPs, and Interviews.',
  },
  {
    icon: Target,
    title: 'Strong Band-Score Track Record',
    detail: 'Guided numerous students to hit their target IELTS bands with practical strategy.',
  },
  {
    icon: Users,
    title: 'Personalised Mentorship',
    detail: 'Direct 1-on-1 feedback and custom study roadmaps for every learner.',
  },
]

export function MentorSection() {
  return (
    <section id="mentor" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#2B2B45]/12 bg-white p-6 shadow-xs sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm pt-4">
                <div className="absolute top-0 left-1/2 z-10 -translate-x-1/2 rounded-xl bg-[#A23B68] px-4 py-1.5 text-xs font-bold tracking-wide whitespace-nowrap text-white shadow-sm">
                  Lead Trainer · VASUKI
                </div>
                <div className="overflow-hidden rounded-3xl border border-[#2B2B45]/12 bg-[#F6EBF0] shadow-md">
                  <img
                    src="/janki-prasad.jpg"
                    alt="Janki Prasad, Lead Trainer at VASUKI"
                    className="aspect-[4/4.4] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Bio & Highlights Column */}
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#E3C5D2]/60 px-4 py-1 text-xs font-bold tracking-wider text-[#A23B68] uppercase">
                Know Your Mentor
              </span>

              <h2 className="font-poster mt-4 text-3xl font-bold tracking-tight text-[#2B2B45] sm:text-4xl">
                Janki Prasad
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#A23B68]">
                Spoken English, IELTS, SOP &amp; Interview Coach
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#2B2B45]/80">
                With years of dedicated teaching experience, I founded VASUKI to replace
                one-size-fits-all coaching with focused, human-centered mentorship. Rather than
                pushing memorized templates, she diagnoses each student&apos;s specific speaking
                and writing gaps, helping many learners overcome hesitation, build natural
                fluency, and achieve strong IELTS band scores.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {MENTOR_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#2B2B45]/10 bg-[#F6EBF0]/45 p-4"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#A23B68] text-white">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-display mt-3 text-sm font-bold text-[#2B2B45]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#2B2B45]/72">
                        {item.detail}
                      </p>
                    </div>
                  )
                })}
              </div>

              <div className="mt-8">
                <a
                  href="#book-demo"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2B2B45] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1e1e32] hover:shadow-md"
                >
                  Book a Free Demo
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
