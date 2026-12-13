export function MonsteraMotif({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Clean rounded botanical monstera leaf tucked into the top-right corner */}
      <path
        d="M214 6 C190 8 164 20 146 38 C162 42 176 48 188 54 C166 56 140 58 118 66 C138 72 158 80 174 88 C148 88 122 92 100 104 C122 110 144 120 162 132 C136 130 112 134 94 146 C116 154 140 164 164 166 C188 168 206 150 212 124 C218 96 218 46 214 6 Z"
        fill="#A23B68"
      />
      <path
        d="M206 16 C176 52 146 88 112 130"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
    </svg>
  )
}

export function GeometricDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 py-2 ${className}`} aria-hidden="true">
      <span className="h-px w-14 bg-[#2B2B45]/12" />
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 1L14.5 8L8 15L1.5 8L8 1Z"
          stroke="#A23B68"
          strokeWidth="1.4"
          fill="#E3C5D2"
        />
        <circle cx="8" cy="8" r="2" fill="#A23B68" />
      </svg>
      <span className="h-px w-14 bg-[#2B2B45]/12" />
    </div>
  )
}

export function VasukiLogo({ dark = false }) {
  if (dark) {
    return (
      <a
        href="#"
        className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-xs transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none"
      >
        <img
          src="/vasuki-navbar-logo.png"
          alt="VASUKI"
          className="h-5 w-auto object-contain"
        />
      </a>
    )
  }

  return (
    <a href="#" className="group inline-flex items-center focus:outline-none">
      <img
        src="/vasuki-navbar-logo.png"
        alt="VASUKI"
        className="h-6 w-auto object-contain transition-transform duration-200 group-hover:-translate-y-0.5 sm:h-7"
      />
    </a>
  )
}

export function LightbulbLearnerSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Lightbulb */}
      <g>
        <line x1="56" y1="18" x2="56" y2="8" stroke="#2B2B45" strokeWidth="2" strokeLinecap="round" />
        <line x1="38" y1="26" x2="31" y2="19" stroke="#2B2B45" strokeWidth="2" strokeLinecap="round" />
        <line x1="74" y1="26" x2="81" y2="19" stroke="#2B2B45" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M44 42C44 35.3726 49.3726 30 56 30C62.6274 30 68 35.3726 68 42C68 46.5 65.5 50.2 62 52.3V57H50V52.3C46.5 50.2 44 46.5 44 42Z"
          fill="#FBBF24"
          stroke="#2B2B45"
          strokeWidth="2"
        />
        <rect x="51" y="57" width="10" height="5" rx="2" fill="#2B2B45" />
      </g>

      {/* Checkmark circle */}
      <circle cx="176" cy="64" r="13" stroke="#2B2B45" strokeWidth="2" fill="#FFFFFF" />
      <path d="M170 64L174.5 68.5L183 59.5" stroke="#A23B68" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Hair back */}
      <path
        d="M92 78C86 95 88 122 104 130H162C170 116 164 88 152 72C140 58 102 58 92 78Z"
        fill="#1E1E32"
      />
      {/* Sweater */}
      <path
        d="M66 146C52 146 44 134 46 116L62 118C62 126 66 130 74 128L108 118C124 114 148 116 164 128C178 139 188 158 184 172C180 184 166 186 150 186H104L90 154L66 146Z"
        fill="#A23B68"
      />
      {/* Pointing hand */}
      <circle cx="48" cy="108" r="10" fill="#F9B89F" />
      <path d="M44 102V88C44 85.8 47.5 85.8 47.5 88V100" stroke="#F9B89F" strokeWidth="5" strokeLinecap="round" />
      {/* Neck & Face */}
      <rect x="112" y="102" width="16" height="18" rx="6" fill="#F9B89F" />
      <circle cx="118" cy="84" r="22" fill="#F9B89F" />
      {/* Hair front */}
      <path
        d="M96 80C98 64 116 58 132 64C144 69 144 84 136 88C128 74 112 72 96 80Z"
        fill="#1E1E32"
      />
      {/* Eyes & Smile */}
      <circle cx="109" cy="84" r="2.2" fill="#2B2B45" />
      <circle cx="121" cy="84" r="2.2" fill="#2B2B45" />
      <path d="M111 92C113.5 95 117.5 95 120 92" stroke="#2B2B45" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
