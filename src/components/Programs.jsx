import { CheckCircle2, GraduationCap, MessageSquare, FileText, Briefcase, Compass } from 'lucide-react'

const GOAL_FILTERS = [
  { label: 'Need IELTS Band 7.5+', course: 'IELTS Preparation (Academic)' },
  { label: 'Hesitate when speaking', course: 'Spoken English' },
  { label: 'Applying abroad (SOP)', course: 'SOP Writing' },
  { label: 'Interview', course: 'Interview Preparation' },
]

const PROGRAMS = [
  {
    title: 'IELTS Preparation',
    bookingValue: 'IELTS Preparation (Academic)',
    subtitle: 'Academic & General Training',
    audience: 'For university applicants & PR candidates',
    outcome: 'Structured band-score improvement across all four modules without rote memorization.',
    icon: GraduationCap,
    dark: false,
    bullets: [
      'Diagnostic weakness mapping in your very first session',
      'Custom study plan & timed essay/letter evaluations',
      'Full LRWS (Listening, Reading, Writing, Speaking) mastery',
    ],
  },
  {
    title: 'Spoken English',
    bookingValue: 'Spoken English',
    subtitle: 'Fluency & Everyday Confidence',
    audience: 'For learners overcoming hesitation',
    outcome: 'Speak clearly and naturally in meetings, social conversations, and daily life.',
    icon: MessageSquare,
    dark: true,
    bullets: [
      'Judgment-free daily speaking drills from Day One',
      'Live gentle corrections on pronunciation & sentence flow',
      'Practical vocabulary you actually use in conversation',
    ],
  },
  {
    title: 'SOP Writing',
    bookingValue: 'SOP Writing',
    subtitle: 'Statements of Purpose',
    audience: 'For Masters, PhD & study-abroad applicants',
    outcome: 'Craft an authentic, cohesive narrative that reflects your true academic journey.',
    icon: FileText,
    dark: true,
    bullets: [
      '1-on-1 brainstorming to uncover your strongest story',
      'Structural editing for clarity, tone, and program fit',
      'Zero generic templates, 100% your genuine voice',
    ],
  },
  {
    title: 'Interview Preparation',
    bookingValue: 'Interview Preparation',
    subtitle: 'Academic & Career Readiness',
    audience: 'For job seekers & admission interviews',
    outcome: 'Walk into high-stakes interviews calm, structured, and ready for follow-up questions.',
    icon: Briefcase,
    dark: false,
    bullets: [
      'Realistic mock interviews tailored to your target role or degree',
      'Answer structuring frameworks for behavioral & technical prompts',
      'Actionable feedback on pacing, clarity, and delivery',
    ],
  },
]

export function Programs({ selectedCourse = '', onSelectCourse }) {
  return (
    <section id="programs" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#A23B68] px-4 py-1 text-xs font-bold tracking-wider text-white uppercase">
            Core Programs
          </span>
          <h2 className="font-poster mt-4 text-3xl font-bold tracking-tight text-[#2B2B45] sm:text-4xl">
            Four Focused Tracks. One Personal Approach.
          </h2>
          <p className="mt-4 text-base text-[#2B2B45]/75">
            Every program runs in live 1-hour online sessions with clear milestones, practical
            feedback, and zero overcrowded lecture halls.
          </p>
        </div>

        {/* Interactive "Which Program Fits Me?" Selector */}
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#2B2B45]/10 bg-white/95 p-4 text-center shadow-2xs sm:p-5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#A23B68] uppercase">
            <Compass className="h-3.5 w-3.5" />
            Which Program Fits Me? Pick Your Goal:
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {GOAL_FILTERS.map((item) => {
              const isSelected = selectedCourse === item.course
              return (
                <button
                  key={item.course}
                  type="button"
                  onClick={() => onSelectCourse?.(isSelected ? '' : item.course)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#2B2B45] text-white shadow-xs'
                      : 'border border-[#2B2B45]/12 bg-[#F6EBF0]/65 text-[#2B2B45] hover:border-[#A23B68]/40 hover:bg-[#E3C5D2]/60 hover:text-[#A23B68]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
          {PROGRAMS.map((program) => {
            const Icon = program.icon
            const isDark = program.dark
            const isHighlighted = selectedCourse === program.bookingValue

            return (
              <div key={program.title} className="relative pt-5">
                {/* Signature overlapping berry pill tab */}
                <div className="absolute top-0 left-7 z-10 inline-flex items-center gap-2 rounded-xl bg-[#A23B68] px-4 py-1.5 text-xs font-bold text-white shadow-sm">
                  {isHighlighted ? 'Recommended for Your Goal' : program.audience}
                </div>

                <article
                  className={`flex h-full flex-col justify-between rounded-3xl border p-7 pt-9 transition-all duration-200 hover:-translate-y-1 sm:p-8 sm:pt-10 ${
                    isDark
                      ? 'border-[#2B2B45] bg-[#2B2B45] text-white shadow-md'
                      : 'border-[#2B2B45]/12 bg-white text-[#2B2B45] shadow-xs hover:border-[#A23B68]/35'
                  } ${isHighlighted ? 'ring-3 ring-[#A23B68] ring-offset-2' : ''}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-poster text-2xl font-bold tracking-tight">
                          {program.title}
                        </h3>
                        <p
                          className={`mt-0.5 text-sm font-semibold ${
                            isDark ? 'text-[#E3C5D2]' : 'text-[#A23B68]'
                          }`}
                        >
                          {program.subtitle}
                        </p>
                      </div>
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                          isDark
                            ? 'bg-white/10 text-[#E3C5D2]'
                            : 'bg-[#E3C5D2]/45 text-[#A23B68]'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>

                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        isDark ? 'text-white/82' : 'text-[#2B2B45]/78'
                      }`}
                    >
                      {program.outcome}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {program.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isDark ? 'text-[#E3C5D2]' : 'text-[#A23B68]'
                            }`}
                          />
                          <span className={isDark ? 'text-white/92' : 'text-[#2B2B45]/88'}>
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-current/10 pt-5">
                    <a
                      href="#book-demo"
                      onClick={() => onSelectCourse?.(program.bookingValue)}
                      className={`inline-flex items-center text-sm font-semibold transition-colors ${
                        isDark
                          ? 'text-[#E3C5D2] hover:text-white'
                          : 'text-[#A23B68] hover:text-[#2B2B45]'
                      }`}
                    >
                      Book a free demo for {program.title} →
                    </a>
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
