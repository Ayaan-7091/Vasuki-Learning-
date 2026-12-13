import { useState } from 'react'
import { Instagram, Sparkles, Check, X, RotateCw, ArrowUpRight } from 'lucide-react'

const SAMPLE_QUIZZES = [
  {
    word: 'Articulate',
    phonetic: '/ɑːrˈtɪkjələt/',
    partOfSpeech: 'adjective',
    prompt: 'In an IELTS Speaking or job interview, what does it mean to be "articulate"?',
    options: [
      'Speaking very quickly to sound fluent',
      'Expressing ideas clearly and coherently',
      'Using rare, complicated words in every sentence',
    ],
    correctIndex: 1,
    explanation:
      'Being articulate means expressing thoughts clearly and effectively. Examiners reward clarity far more than forced jargon.',
  },
  {
    word: 'Mitigate',
    phonetic: '/ˈmɪtɪɡeɪt/',
    partOfSpeech: 'verb',
    prompt: 'In IELTS Writing Task 2, how is "mitigate" best used?',
    options: [
      'To make a problem less severe or painful',
      'To completely ignore an issue',
      'To double the impact of a policy',
    ],
    correctIndex: 0,
    explanation:
      '"Mitigate" means to reduce the severity of something, for example: "Governments can mitigate traffic congestion by investing in rail."',
  },
  {
    word: 'Pragmatic',
    phonetic: '/præɡˈmætɪk/',
    partOfSpeech: 'adjective',
    prompt: 'Which best describes a "pragmatic" approach in an SOP or interview?',
    options: [
      'Overly emotional and idealistic',
      'Practical, realistic, and focused on results',
      'Hesitant to make any decision',
    ],
    correctIndex: 1,
    explanation:
      '"Pragmatic" describes dealing with things sensibly and realistically, making it a great word for interviews and academic essays.',
  },
]

export function DailyVocabSpotlight() {
  const [quizIndex, setQuizIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)

  const currentQuiz = SAMPLE_QUIZZES[quizIndex]
  const hasAnswered = selectedOption !== null
  const isCorrect = selectedOption === currentQuiz.correctIndex

  const handleNextWord = () => {
    setSelectedOption(null)
    setQuizIndex((prev) => (prev + 1) % SAMPLE_QUIZZES.length)
  }

  return (
    <section id="daily-vocab" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-[#A23B68]/20 bg-[#F6EBF0] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-xl bg-[#E3C5D2] px-4 py-1.5 text-xs font-bold tracking-wider text-[#A23B68] uppercase">
                <Instagram className="h-3.5 w-3.5" />
                Daily Vocabulary on Instagram
              </div>

              <h2 className="font-poster mt-5 text-3xl font-bold tracking-tight text-[#2B2B45] sm:text-4xl">
                Learn One Useful Word Every Day with{' '}
                <span className="text-[#A23B68]">@vasuki_learning</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#2B2B45]/82">
                Vocabulary sticks when you test yourself in context, not when you stare at a
                500-word spreadsheet. Every day on Instagram, we post{' '}
                <strong className="font-semibold text-[#2B2B45]">
                  interactive word quizzes
                </strong>{' '}
                designed for practical Spoken English and high-band IELTS writing &amp; speaking.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-[#2B2B45]/82">
                <li className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#A23B68]" />
                  <span>1-minute daily Story &amp; Reel quizzes you can play on your commute</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#A23B68]" />
                  <span>Real example sentences for IELTS, SOPs, and workplace conversations</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="https://instagram.com/vasuki_learning"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#A23B68] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8c3158] hover:shadow-md"
                >
                  <Instagram className="h-4 w-4" />
                  Follow @vasuki_learning for Daily Quizzes
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Interactive Sample Daily Word Quiz Card */}
            <div className="pt-8 lg:col-span-6 lg:pt-12">
              <div className="relative rounded-3xl border border-[#2B2B45]/10 bg-white p-6 shadow-sm sm:p-8">
                {/* Official VASUKI mascot resting on top of the quiz card */}
                <img
                  src="/vasuki-mascot.png"
                  alt="VASUKI mascot pointing to the Daily Word Quiz"
                  className="pointer-events-none absolute -top-24 right-2 hidden h-28 w-auto object-contain drop-shadow-xs sm:block lg:-top-28 lg:right-4 lg:h-32"
                />

                <div className="flex items-center justify-between border-b border-[#2B2B45]/10 pb-4">
                  <div>
                    <span className="inline-block rounded-lg bg-[#E3C5D2] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#A23B68] uppercase">
                      Daily Word Quiz
                    </span>
                    <div className="mt-2 flex flex-wrap items-baseline gap-2">
                      <h3 className="font-poster text-2xl font-bold text-[#2B2B45]">
                        {currentQuiz.word}
                      </h3>
                      <span className="text-xs text-[#2B2B45]/55">{currentQuiz.phonetic}</span>
                      <span className="rounded-full bg-[#F6EBF0] px-2.5 py-0.5 text-[11px] font-semibold text-[#A23B68]">
                        {currentQuiz.partOfSpeech}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleNextWord}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#2B2B45]/12 px-3 py-1.5 text-xs font-semibold text-[#2B2B45]/80 transition-colors hover:border-[#A23B68]/40 hover:bg-[#F6EBF0] hover:text-[#A23B68]"
                    title="Try another sample word"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    Next Word
                  </button>
                </div>

                <p className="mt-5 text-sm font-medium text-[#2B2B45]">{currentQuiz.prompt}</p>

                <div className="mt-4 space-y-2.5">
                  {currentQuiz.options.map((option, idx) => {
                    const isThisSelected = selectedOption === idx
                    const isThisCorrect = idx === currentQuiz.correctIndex

                    let optionStyle =
                      'border-[#2B2B45]/12 bg-white text-[#2B2B45] hover:border-[#A23B68]/45 hover:bg-[#F6EBF0]/60'

                    if (hasAnswered) {
                      if (isThisCorrect) {
                        optionStyle =
                          'border-emerald-600/40 bg-emerald-50 text-emerald-950 font-medium'
                      } else if (isThisSelected) {
                        optionStyle = 'border-[#A23B68]/50 bg-[#F6EBF0] text-[#A23B68]'
                      } else {
                        optionStyle = 'border-[#2B2B45]/8 bg-white text-[#2B2B45]/45'
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={hasAnswered}
                        onClick={() => setSelectedOption(idx)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition-all disabled:cursor-default ${optionStyle}`}
                      >
                        <span>{option}</span>
                        {hasAnswered && isThisCorrect && (
                          <Check className="h-4 w-4 shrink-0 text-emerald-700" />
                        )}
                        {hasAnswered && isThisSelected && !isThisCorrect && (
                          <X className="h-4 w-4 shrink-0 text-[#A23B68]" />
                        )}
                      </button>
                    )
                  })}
                </div>

                {hasAnswered ? (
                  <div
                    className={`mt-5 rounded-2xl p-4 text-xs leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-50 text-emerald-900'
                        : 'bg-[#E3C5D2]/45 text-[#2B2B45]'
                    }`}
                  >
                    <p className="font-bold">
                      {isCorrect ? 'Spot on!' : 'Good try. Here is the key takeaway:'}
                    </p>
                    <p className="mt-1">{currentQuiz.explanation}</p>
                  </div>
                ) : (
                  <p className="mt-4 text-center text-xs text-[#2B2B45]/55">
                    Tap an option above to test your answer
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
