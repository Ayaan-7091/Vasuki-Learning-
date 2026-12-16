import { useState } from 'react'
import {
  Calculator,
  Minus,
  Plus,
  ArrowRight,
  Download,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
} from 'lucide-react'
import { generateScoreReportPdf } from '../utils/generateScoreReportPdf'

function rawListeningToBand(raw) {
  if (raw >= 39) return 9.0
  if (raw >= 37) return 8.5
  if (raw >= 35) return 8.0
  if (raw >= 32) return 7.5
  if (raw >= 30) return 7.0
  if (raw >= 26) return 6.5
  if (raw >= 23) return 6.0
  if (raw >= 18) return 5.5
  if (raw >= 16) return 5.0
  if (raw >= 13) return 4.5
  if (raw >= 10) return 4.0
  if (raw >= 8) return 3.5
  if (raw >= 6) return 3.0
  if (raw >= 4) return 2.5
  return 2.0
}

function rawReadingAcademicToBand(raw) {
  if (raw >= 39) return 9.0
  if (raw >= 37) return 8.5
  if (raw >= 35) return 8.0
  if (raw >= 33) return 7.5
  if (raw >= 30) return 7.0
  if (raw >= 27) return 6.5
  if (raw >= 23) return 6.0
  if (raw >= 19) return 5.5
  if (raw >= 15) return 5.0
  if (raw >= 13) return 4.5
  if (raw >= 10) return 4.0
  if (raw >= 8) return 3.5
  if (raw >= 6) return 3.0
  if (raw >= 4) return 2.5
  return 2.0
}

function rawReadingGeneralToBand(raw) {
  if (raw >= 40) return 9.0
  if (raw >= 39) return 8.5
  if (raw >= 37) return 8.0
  if (raw >= 36) return 7.5
  if (raw >= 34) return 7.0
  if (raw >= 32) return 6.5
  if (raw >= 30) return 6.0
  if (raw >= 27) return 5.5
  if (raw >= 23) return 5.0
  if (raw >= 19) return 4.5
  if (raw >= 15) return 4.0
  if (raw >= 12) return 3.5
  if (raw >= 9) return 3.0
  if (raw >= 6) return 2.5
  return 2.0
}

function bandToTypicalRaw(band, converter) {
  for (let r = 40; r >= 0; r--) {
    if (converter(r) <= band) return r
  }
  return 0
}

function getBandDescriptor(band) {
  if (band >= 8.5) return { title: 'Very Good to Expert User', level: 'CEFR C2' }
  if (band >= 7.5) return { title: 'Very Good User', level: 'CEFR C1+' }
  if (band >= 7.0) return { title: 'Good User', level: 'CEFR C1' }
  if (band >= 6.0) return { title: 'Competent User', level: 'CEFR B2' }
  if (band >= 5.0) return { title: 'Modest User', level: 'CEFR B1' }
  return { title: 'Limited User', level: 'CEFR A2/B1' }
}

export function BandCalculator({ onSelectCourse }) {
  const [examType, setExamType] = useState('academic')
  const [candidateName, setCandidateName] = useState('')
  const [downloading, setDownloading] = useState(false)

  // Input mode for Listening and Reading: 'band' or 'raw' (out of 40)
  const [inputMode, setInputMode] = useState({
    listening: 'raw',
    reading: 'raw',
  })

  const [rawScores, setRawScores] = useState({
    listening: 30,
    reading: 28,
  })

  const [bandScores, setBandScores] = useState({
    listening: 7.0,
    reading: 6.5,
    writing: 6.0,
    speaking: 6.5,
  })

  const readingConverter =
    examType === 'academic' ? rawReadingAcademicToBand : rawReadingGeneralToBand

  const effectiveListening =
    inputMode.listening === 'raw'
      ? rawListeningToBand(rawScores.listening)
      : bandScores.listening

  const effectiveReading =
    inputMode.reading === 'raw'
      ? readingConverter(rawScores.reading)
      : bandScores.reading

  const rawAverage =
    (effectiveListening + effectiveReading + bandScores.writing + bandScores.speaking) / 4
  const overallBand = Math.round(rawAverage * 2) / 2
  const descriptor = getBandDescriptor(overallBand)

  const toggleMode = (skillKey, nextMode) => {
    if (inputMode[skillKey] === nextMode) return
    const converter = skillKey === 'listening' ? rawListeningToBand : readingConverter

    if (nextMode === 'raw') {
      setRawScores((prev) => ({
        ...prev,
        [skillKey]: bandToTypicalRaw(bandScores[skillKey], converter),
      }))
    } else {
      setBandScores((prev) => ({
        ...prev,
        [skillKey]: converter(rawScores[skillKey]),
      }))
    }
    setInputMode((prev) => ({ ...prev, [skillKey]: nextMode }))
  }

  const updateRawScore = (skillKey, nextVal) => {
    const clamped = Math.min(40, Math.max(0, Math.round(nextVal)))
    setRawScores((prev) => ({ ...prev, [skillKey]: clamped }))
  }

  const updateBandScore = (skillKey, nextVal) => {
    const clamped = Math.min(9.0, Math.max(4.0, Math.round(nextVal * 2) / 2))
    setBandScores((prev) => ({ ...prev, [skillKey]: clamped }))
  }

  const handleExamTypeChange = (nextType) => {
    setExamType(nextType)
  }

  const handleDownloadPdf = async () => {
    setDownloading(true)
    try {
      await generateScoreReportPdf({
        candidateName,
        examType,
        overallBand,
        rawAverage,
        descriptor,
        skills: [
          { label: 'Listening', band: effectiveListening },
          { label: 'Reading', band: effectiveReading },
          { label: 'Writing', band: bandScores.writing },
          { label: 'Speaking', band: bandScores.speaking },
        ],
      })
    } finally {
      setDownloading(false)
    }
  }

  const skillCards = [
    {
      key: 'listening',
      label: 'Listening',
      icon: Headphones,
      supportsRaw: true,
      currentBand: effectiveListening,
    },
    {
      key: 'reading',
      label: 'Reading',
      icon: BookOpen,
      supportsRaw: true,
      currentBand: effectiveReading,
    },
    {
      key: 'writing',
      label: 'Writing',
      icon: PenTool,
      supportsRaw: false,
      currentBand: bandScores.writing,
    },
    {
      key: 'speaking',
      label: 'Speaking',
      icon: Mic,
      supportsRaw: false,
      currentBand: bandScores.speaking,
    },
  ]

  return (
    <section id="band-calculator" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#2B2B45]/12 bg-white p-6 shadow-xs sm:p-10 lg:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3C5D2]/60 px-4 py-1 text-xs font-bold tracking-wider text-[#A23B68] uppercase">
              <Calculator className="h-3.5 w-3.5" />
              Free IELTS Tool
            </span>
            <h2 className="font-poster mt-4 text-3xl font-bold tracking-tight text-[#2B2B45] sm:text-4xl lg:text-5xl">
              IELTS Band Score <span className="text-[#A23B68]">Calculator</span>
            </h2>
            <p className="mt-4 text-sm text-[#2B2B45]/75 sm:text-base">
              Enter your Listening and Reading scores out of 40 (or by band), set Writing and
              Speaking, and get your official rounded IELTS band.
            </p>

            {/* Academic vs General Training Toggle */}
            <div className="mt-6 inline-flex items-center rounded-full border border-[#2B2B45]/12 bg-[#F6EBF0]/50 p-1">
              <button
                type="button"
                onClick={() => handleExamTypeChange('academic')}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  examType === 'academic'
                    ? 'bg-[#2B2B45] text-white shadow-2xs'
                    : 'text-[#2B2B45]/75 hover:text-[#2B2B45]'
                }`}
              >
                IELTS Academic
              </button>
              <button
                type="button"
                onClick={() => handleExamTypeChange('general')}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  examType === 'general'
                    ? 'bg-[#2B2B45] text-white shadow-2xs'
                    : 'text-[#2B2B45]/75 hover:text-[#2B2B45]'
                }`}
              >
                IELTS General Training
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left: 4 Module Controls */}
            <div className="space-y-4 lg:col-span-7">
              {skillCards.map((skill) => {
                const Icon = skill.icon
                const isRaw = skill.supportsRaw && inputMode[skill.key] === 'raw'

                return (
                  <div
                    key={skill.key}
                    className="rounded-2xl border border-[#2B2B45]/10 bg-[#F6EBF0]/35 p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#A23B68] shadow-2xs">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <label
                            htmlFor={`calc-${skill.key}`}
                            className="font-display block text-sm font-bold text-[#2B2B45] sm:text-base"
                          >
                            {skill.label}
                          </label>
                          {skill.supportsRaw && (
                            <span className="text-[11px] font-medium text-[#A23B68]">
                              Band {skill.currentBand.toFixed(1)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {/* Band vs Score /40 toggle for Reading & Listening */}
                        {skill.supportsRaw && (
                          <div className="inline-flex rounded-full border border-[#2B2B45]/12 bg-white p-0.5 text-[11px] font-bold">
                            <button
                              type="button"
                              onClick={() => toggleMode(skill.key, 'raw')}
                              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                                isRaw
                                  ? 'bg-[#A23B68] text-white'
                                  : 'text-[#2B2B45]/70 hover:text-[#2B2B45]'
                              }`}
                            >
                              Score / 40
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleMode(skill.key, 'band')}
                              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                                !isRaw
                                  ? 'bg-[#A23B68] text-white'
                                  : 'text-[#2B2B45]/70 hover:text-[#2B2B45]'
                              }`}
                            >
                              Band
                            </button>
                          </div>
                        )}

                        {/* Stepper Controls */}
                        {isRaw ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateRawScore(skill.key, rawScores[skill.key] - 1)
                              }
                              disabled={rawScores[skill.key] <= 0}
                              aria-label={`Decrease ${skill.label} raw score`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#2B2B45]/15 bg-white text-[#2B2B45] transition-colors hover:border-[#A23B68] hover:text-[#A23B68] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="font-poster w-16 text-center text-base font-bold text-[#2B2B45]">
                              {rawScores[skill.key]}
                              <span className="text-xs font-medium text-[#2B2B45]/55"> / 40</span>
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateRawScore(skill.key, rawScores[skill.key] + 1)
                              }
                              disabled={rawScores[skill.key] >= 40}
                              aria-label={`Increase ${skill.label} raw score`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#2B2B45]/15 bg-white text-[#2B2B45] transition-colors hover:border-[#A23B68] hover:text-[#A23B68] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateBandScore(skill.key, bandScores[skill.key] - 0.5)
                              }
                              disabled={bandScores[skill.key] <= 4.0}
                              aria-label={`Decrease ${skill.label} band`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#2B2B45]/15 bg-white text-[#2B2B45] transition-colors hover:border-[#A23B68] hover:text-[#A23B68] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="font-poster w-12 text-center text-lg font-bold text-[#2B2B45]">
                              {bandScores[skill.key].toFixed(1)}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateBandScore(skill.key, bandScores[skill.key] + 0.5)
                              }
                              disabled={bandScores[skill.key] >= 9.0}
                              aria-label={`Increase ${skill.label} band`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#2B2B45]/15 bg-white text-[#2B2B45] transition-colors hover:border-[#A23B68] hover:text-[#A23B68] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Range Slider */}
                    {isRaw ? (
                      <input
                        id={`calc-${skill.key}`}
                        type="range"
                        min="0"
                        max="40"
                        step="1"
                        value={rawScores[skill.key]}
                        onChange={(e) =>
                          updateRawScore(skill.key, parseInt(e.target.value, 10))
                        }
                        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#2B2B45]/15 accent-[#A23B68]"
                      />
                    ) : (
                      <input
                        id={`calc-${skill.key}`}
                        type="range"
                        min="4"
                        max="9"
                        step="0.5"
                        value={bandScores[skill.key]}
                        onChange={(e) =>
                          updateBandScore(skill.key, parseFloat(e.target.value))
                        }
                        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#2B2B45]/15 accent-[#A23B68]"
                      />
                    )}
                  </div>
                )
              })}
            </div>

            {/* Right: Overall Band Result Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#2B2B45] p-7 text-white shadow-md sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-[#A23B68] px-3.5 py-1 text-xs font-bold tracking-wider text-white uppercase">
                    Estimated Result
                  </span>
                  <span className="text-xs font-semibold text-[#E3C5D2]">
                    {examType === 'academic' ? 'Academic' : 'General Training'}
                  </span>
                </div>

                <div className="mt-6 flex items-baseline gap-3">
                  <span className="font-poster text-6xl font-bold tracking-tight text-white">
                    {overallBand.toFixed(1)}
                  </span>
                  <span className="text-sm font-medium text-[#E3C5D2]">Overall Band</span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-white/12 px-3 py-1 font-semibold text-white">
                    {descriptor.title}
                  </span>
                  <span className="rounded-full bg-white/12 px-3 py-1 font-semibold text-[#E3C5D2]">
                    {descriptor.level}
                  </span>
                </div>

                {/* 4-Skill Summary Grid */}
                <div className="mt-6 grid grid-cols-4 gap-2 text-center">
                  {skillCards.map((skill) => (
                    <div
                      key={skill.key}
                      className="rounded-xl border border-white/12 bg-white/6 px-2 py-2.5"
                    >
                      <span className="block text-[10px] font-semibold tracking-wider text-white/65 uppercase">
                        {skill.label.slice(0, 1)}
                      </span>
                      <span className="font-poster mt-0.5 block text-base font-bold text-white">
                        {skill.currentBand.toFixed(1)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-white/12 bg-white/6 p-4 text-xs leading-relaxed text-white/85">
                  <p>
                    <strong className="text-white">Raw Average:</strong> {rawAverage.toFixed(2)}
                  </p>
                  <p className="mt-1.5 text-white/75">
                    Official IELTS rounding: .25 rounds up to .5, and .75 rounds up to the next
                    whole band.
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <div>
                    <label
                      htmlFor="pdf-candidate-name"
                      className="block text-[11px] font-semibold tracking-wider text-white/75 uppercase"
                    >
                      Your Name (Optional, for PDF)
                    </label>
                    <input
                      id="pdf-candidate-name"
                      type="text"
                      placeholder="Leave blank or enter name for report"
                      value={candidateName}
                      onChange={(e) => setCandidateName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#E3C5D2] focus:ring-2 focus:ring-[#E3C5D2]/20 focus:outline-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={downloading}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/20 disabled:cursor-wait disabled:opacity-70"
                  >
                    <Download className="h-4 w-4 text-[#E3C5D2]" />
                    {downloading ? 'Generating PDF...' : 'Download Score Report (PDF)'}
                  </button>

                  <a
                    href="#book-demo"
                    onClick={() =>
                      onSelectCourse?.(
                        overallBand >= 9.0
                          ? 'SOP Writing'
                          : examType === 'academic'
                            ? 'IELTS Preparation (Academic)'
                            : 'IELTS Preparation (General)'
                      )
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#A23B68] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8c3158] hover:shadow-md"
                  >
                    {overallBand >= 9.0
                      ? 'Already at 9.0! Prep SOP & Interviews'
                      : overallBand >= 8.5
                        ? 'Aim for Band 9.0 Mastery'
                        : 'Push This +1.0 Band Higher'}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
