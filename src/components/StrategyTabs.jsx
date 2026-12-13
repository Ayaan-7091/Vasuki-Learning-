import { useState } from 'react'
import { Headphones, BookOpen, PenTool, Mic, XCircle, CheckCircle2 } from 'lucide-react'

const MODULES = [
  {
    id: 'listening',
    label: 'Listening',
    icon: Headphones,
    headline: 'Catch Key Details on the First Play',
    practice:
      'Practice predicting answer types before the audio starts, tracking speaker signposts, and spotting distractors across all four IELTS sections.',
    oldHabit:
      'Trying to transcribe every word and missing the next two answers when a speaker self-corrects.',
    vasukiStrategy:
      'Active keyword mapping & distractor awareness so you stay one step ahead of the recording.',
  },
  {
    id: 'reading',
    label: 'Reading',
    icon: BookOpen,
    headline: 'Locate Evidence Without Rereading Everything',
    practice:
      'Master skimming for structure, scanning for paraphrases, and distinguishing False vs. Not Given with clear, repeatable logic.',
    oldHabit:
      'Reading dense passages word-for-word from start to finish and running out of time on Passage 3.',
    vasukiStrategy:
      'Question-first triage and synonym-matching drills that cut wasted minutes while boosting accuracy.',
  },
  {
    id: 'writing',
    label: 'Writing',
    icon: PenTool,
    headline: 'Clear Structure Over Forced Complexity',
    practice:
      'Build cohesive Task 1 data/letter summaries and Task 2 essays with logical paragraphing, precise grammar, and line-by-line mentor feedback.',
    oldHabit:
      'Memorizing rigid essay templates or stuffing awkward "big words" that hurt coherence.',
    vasukiStrategy:
      'Natural academic phrasing, clear position development, and targeted grammar fixes from your own drafts.',
  },
  {
    id: 'speaking',
    label: 'Speaking',
    icon: Mic,
    headline: 'Sound Natural, Thoughtful & Unscripted',
    practice:
      'Simulate Parts 1, 2, and 3 live in small batches, learning how to extend answers naturally and handle unfamiliar cue-card topics calmly.',
    oldHabit:
      'Memorizing scripted answers word-for-word, which examiners spot immediately and penalize.',
    vasukiStrategy:
      'Idea-structuring frameworks and real-time conversational drills so you sound like your best self.',
  },
]

export function StrategyTabs() {
  const [activeId, setActiveId] = useState('speaking')
  const active = MODULES.find((m) => m.id === activeId) || MODULES[0]

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#2B2B45]/12 bg-white p-6 shadow-xs sm:p-10 lg:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#A23B68] px-4 py-1 text-xs font-bold tracking-wider text-white uppercase">
              Practical IELTS &amp; LRWS Strategy
            </span>
            <h2 className="font-poster mt-4 text-2xl font-bold tracking-tight text-[#2B2B45] sm:text-3xl">
              Replace Score-Draining Habits With Real Technique
            </h2>
            <p className="mt-3 text-sm text-[#2B2B45]/75 sm:text-base">
              Explore how we train each of the four IELTS modules in our live 1-hour sessions.
            </p>
          </div>

          {/* Tab Switcher */}
          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="IELTS LRWS Modules"
          >
            {MODULES.map((mod) => {
              const Icon = mod.icon
              const isSelected = mod.id === activeId
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(mod.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#2B2B45] text-white shadow-sm'
                      : 'border border-[#2B2B45]/12 bg-white text-[#2B2B45]/75 hover:border-[#A23B68]/40 hover:bg-[#E3C5D2]/30 hover:text-[#A23B68]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {mod.label}
                </button>
              )
            })}
          </div>

          {/* Active Module Panel */}
          <div
            role="tabpanel"
            className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
          >
            <div className="flex flex-col justify-center rounded-2xl bg-[#E3C5D2]/40 p-6 sm:p-8 lg:col-span-5">
              <span className="text-xs font-bold tracking-wider text-[#A23B68] uppercase">
                {active.label} Module Focus
              </span>
              <h3 className="font-poster mt-2 text-2xl font-bold text-[#2B2B45]">
                {active.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#2B2B45]/82">
                {active.practice}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-[#2B2B45]/12 bg-white p-6">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2B2B45]/65 uppercase">
                  <XCircle className="h-4 w-4 text-[#A23B68]" />
                  Common Score-Draining Habit
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#2B2B45]/82">
                  {active.oldHabit}
                </p>
              </div>

              <div className="rounded-2xl border border-[#2B2B45] bg-[#2B2B45] p-6 text-white">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#E3C5D2] uppercase">
                  <CheckCircle2 className="h-4 w-4 text-[#E3C5D2]" />
                  The VASUKI Strategy
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/92">
                  {active.vasukiStrategy}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
