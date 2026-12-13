import { Users, BookOpenCheck, CalendarClock } from 'lucide-react'

const FEATURES = [
  {
    icon: Users,
    badge: 'Max 5 Learners',
    title: 'Individual Attention',
    description:
      'In a 30-person webinar, you stay on mute. With a strict cap of 5 learners per batch, every student speaks, asks questions, and receives live corrections in every 60-minute class.',
  },
  {
    icon: BookOpenCheck,
    badge: 'Custom Roadmaps',
    title: 'Personalized Study Material',
    description:
      'No generic PDFs dumped into a chat group. Your worksheets, reading drills, and speaking prompts adapt to your current baseline and target goal.',
  },
  {
    icon: CalendarClock,
    badge: 'Morning to Evening',
    title: 'Flexible Batch Timings',
    description:
      'Choose from morning, afternoon, or evening 1-hour slots, plus dedicated weekend batches for working professionals.',
  },
]

export function LearningExperience() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E3C5D2]/60 px-4 py-1 text-xs font-bold tracking-wider text-[#A23B68] uppercase">
            The VASUKI Learning Experience
          </span>
          <h2 className="font-poster mt-4 text-3xl font-bold tracking-tight text-[#2B2B45] sm:text-4xl">
            Why Small Batches Work
          </h2>
          <p className="mt-4 text-base text-[#2B2B45]/75">
            Confidence isn&apos;t built by watching someone else speak. Our 5-student format gives
            you the airtime and personal guidance you need to improve fast.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group relative rounded-3xl border border-[#2B2B45]/10 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#A23B68]/35 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3C5D2]/50 text-[#A23B68] transition-colors group-hover:bg-[#A23B68] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-poster text-sm font-bold tracking-widest text-[#2B2B45]/25">
                    0{index + 1}
                  </span>
                </div>

                <span className="mt-6 inline-block rounded-full bg-[#E3C5D2]/50 px-3 py-1 text-xs font-bold text-[#A23B68]">
                  {feature.badge}
                </span>

                <h3 className="font-poster mt-3 text-xl font-bold text-[#2B2B45]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#2B2B45]/75">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
