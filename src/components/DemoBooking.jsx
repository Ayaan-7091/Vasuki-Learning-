import { useEffect, useState } from 'react'
import { Mail, Copy, Check, Instagram, Send, CheckCircle2, ArrowUpRight } from 'lucide-react'

const COURSE_OPTIONS = [
  'IELTS Preparation (Academic)',
  'IELTS Preparation (General)',
  'Spoken English',
  'SOP Writing',
  'Interview Preparation',
]

const BATCH_SLOTS = [
  'Weekdays',
  'Weekend',
  'Flexible',
]

const EMAIL = 'vasukilearning@gmail.com'

export function DemoBooking({ selectedCourse = '', onCourseChange }) {
  const [formData, setFormData] = useState({
    name: '',
    course: selectedCourse,
    slot: '',
    goal: '',
  })

  useEffect(() => {
    if (selectedCourse) {
      setFormData((prev) => ({ ...prev, course: selectedCourse }))
      setErrors((prev) => ({ ...prev, course: undefined }))
    }
  }, [selectedCourse])
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.'
    }
    if (!formData.course) {
      nextErrors.course = 'Please select a course.'
    }
    if (!formData.slot) {
      nextErrors.slot = 'Please choose a preferred batch slot.'
    }
    if (!formData.goal.trim()) {
      nextErrors.goal = 'Please share your target band or learning goal.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const subject = `Free Demo Class Request: ${formData.course} (${formData.name.trim()})`
    const body = [
      'Hello VASUKI Team,',
      '',
      'I would like to book a Free 1-Hour Demo Class. Here are my details:',
      '',
      `• Name: ${formData.name.trim()}`,
      `• Course Interest: ${formData.course}`,
      `• Preferred Batch Slot: ${formData.slot}`,
      `• Target Band / Goal: ${formData.goal.trim()}`,
      '',
      'Looking forward to hearing from you!',
    ].join('\n')

    const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
    window.location.href = mailtoUrl
  }

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (field === 'course') {
      onCourseChange?.(value)
    }
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (submitted) {
      setSubmitted(false)
    }
  }

  return (
    <section id="book-demo" className="pt-16 pb-0 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#2B2B45] p-6 text-white shadow-xl sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Reassuring copy + direct contact */}
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#A23B68] px-4 py-1 text-xs font-bold tracking-wider text-white uppercase">
                Free Trial Session
              </span>

              <h2 className="font-poster mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Try a Free 1-Hour Class Before You Pay
              </h2>

              <p className="mt-4 text-base leading-relaxed text-white/82">
                Experience our teaching style firsthand with zero obligation. In your free demo
                session, we evaluate your current level, answer your questions, and map out a
                practical study roadmap.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-white/92">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E3C5D2]" />
                  <span>15-minute live speaking &amp; baseline level check</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E3C5D2]" />
                  <span>Personalized batch recommendation &amp; target timeline</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E3C5D2]" />
                  <span>Zero pressure: enroll only if the format feels right for you</span>
                </li>
              </ul>

              {/* Direct Contact Box */}
              <div className="mt-8 space-y-3 rounded-2xl border border-white/12 bg-white/6 p-5">
                <p className="text-xs font-bold tracking-wider text-white/65 uppercase">
                  Prefer Direct Contact?
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#E3C5D2]"
                  >
                    <Mail className="h-4 w-4 text-[#E3C5D2]" />
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/22"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>

                <div className="border-t border-white/10 pt-3">
                  <a
                    href="https://instagram.com/vasuki_learning"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#E3C5D2] transition-colors hover:text-white"
                  >
                    <Instagram className="h-4 w-4" />
                    DM us on Instagram @vasuki_learning
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: White Form Card */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl bg-white p-6 text-[#2B2B45] shadow-lg sm:p-8"
              >
                <h3 className="font-poster text-xl font-bold text-[#2B2B45]">
                  Book Your Free Demo Class
                </h3>
                <p className="mt-1 text-xs text-[#2B2B45]/65">
                  Fill in your details below to open a pre-filled booking email.
                </p>

                <div className="mt-6 space-y-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="block text-xs font-bold tracking-wide text-[#2B2B45] uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      placeholder="e.g., Ananya Sharma"
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-[#2B2B45] placeholder:text-[#2B2B45]/40 focus:ring-2 focus:ring-[#A23B68]/20 focus:outline-none ${
                        errors.name
                          ? 'border-[#A23B68] bg-[#F6EBF0]/40'
                          : 'border-[#2B2B45]/15 focus:border-[#A23B68]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-[#A23B68]">{errors.name}</p>
                    )}
                  </div>

                  {/* Course Interest */}
                  <div>
                    <label
                      htmlFor="demo-course"
                      className="block text-xs font-bold tracking-wide text-[#2B2B45] uppercase"
                    >
                      Course Interest
                    </label>
                    <select
                      id="demo-course"
                      value={formData.course}
                      onChange={(e) => updateField('course', e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#2B2B45] focus:ring-2 focus:ring-[#A23B68]/20 focus:outline-none ${
                        errors.course
                          ? 'border-[#A23B68] bg-[#F6EBF0]/40'
                          : 'border-[#2B2B45]/15 focus:border-[#A23B68]'
                      }`}
                    >
                      <option value="">Select a program...</option>
                      {COURSE_OPTIONS.map((course) => (
                        <option key={course} value={course}>
                          {course}
                        </option>
                      ))}
                    </select>
                    {errors.course && (
                      <p className="mt-1 text-xs font-medium text-[#A23B68]">{errors.course}</p>
                    )}
                  </div>

                  {/* Preferred Batch Slot */}
                  <div>
                    <label
                      htmlFor="demo-slot"
                      className="block text-xs font-bold tracking-wide text-[#2B2B45] uppercase"
                    >
                      Preferred Batch Slot
                    </label>
                    <select
                      id="demo-slot"
                      value={formData.slot}
                      onChange={(e) => updateField('slot', e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#2B2B45] focus:ring-2 focus:ring-[#A23B68]/20 focus:outline-none ${
                        errors.slot
                          ? 'border-[#A23B68] bg-[#F6EBF0]/40'
                          : 'border-[#2B2B45]/15 focus:border-[#A23B68]'
                      }`}
                    >
                      <option value="">Choose a time slot...</option>
                      {BATCH_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.slot && (
                      <p className="mt-1 text-xs font-medium text-[#A23B68]">{errors.slot}</p>
                    )}
                  </div>

                  {/* Target Band / Goal */}
                  <div>
                    <label
                      htmlFor="demo-goal"
                      className="block text-xs font-bold tracking-wide text-[#2B2B45] uppercase"
                    >
                      Target Band / Goal
                    </label>
                    <input
                      id="demo-goal"
                      type="text"
                      placeholder="e.g., IELTS Band 7.5, confident workplace speaking, Fall SOP"
                      value={formData.goal}
                      onChange={(e) => updateField('goal', e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-[#2B2B45] placeholder:text-[#2B2B45]/40 focus:ring-2 focus:ring-[#A23B68]/20 focus:outline-none ${
                        errors.goal
                          ? 'border-[#A23B68] bg-[#F6EBF0]/40'
                          : 'border-[#2B2B45]/15 focus:border-[#A23B68]'
                      }`}
                    />
                    {errors.goal && (
                      <p className="mt-1 text-xs font-medium text-[#A23B68]">{errors.goal}</p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#A23B68] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8c3158] hover:shadow-md"
                >
                  <Send className="h-4 w-4" />
                  Request Free Demo Class
                </button>

                {submitted && (
                  <p className="mt-3 rounded-xl bg-[#F6EBF0] px-4 py-2.5 text-center text-xs text-[#2B2B45]">
                    Your email app should open with a pre-filled inquiry to{' '}
                    <span className="font-semibold text-[#A23B68]">{EMAIL}</span>. If it didn&apos;t
                    open, use the Copy Email button on the left or DM{' '}
                    <span className="font-semibold">@vasuki_learning</span>.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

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
    </section>
  )
}
