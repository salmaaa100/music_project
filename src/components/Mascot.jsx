/**
 * Pip — SoundBase's friendly musical mascot.
 * Uses CSS variables (--accent, --accent-hover) so it automatically
 * reflects the user's chosen profile theme color!
 */
export default function Mascot({
  mood = 'happy',
  size = 84,
  accessory = 'headphones',
  className = '',
}) {
  const showSparkles = mood === 'celebrate'
  const showNotes = mood === 'listening' || mood === 'happy'
  const isThinking = mood === 'thinking'
  const isEncouraging = mood === 'encouraging'

  return (
    <div
      className={`mascot-wrap mood-${mood} ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" width={size} height={size} fill="none">
        {/* Soft background badge */}
        <circle cx="60" cy="62" r="46" fill="var(--accent-soft)" />

        {/* Celebratory sparkles */}
        {showSparkles && (
          <g fill="#f59e0b">
            <path d="M22 24 L25 18 L28 24 L34 27 L28 30 L25 36 L22 30 L16 27 Z" />
            <path d="M96 20 L98.5 15 L101 20 L106 22.5 L101 25 L98.5 30 L96 25 L91 22.5 Z" />
            <circle cx="102" cy="84" r="3.5" fill="#10b981" />
            <circle cx="18" cy="82" r="3" fill="#ec4899" />
          </g>
        )}

        {/* Little floating music note */}
        {showNotes && (
          <g fill="var(--accent)" opacity="0.85">
            <circle cx="98" cy="34" r="4" />
            <path d="M101 34 V20 L109 18 V22 L103 23.5 V34" />
          </g>
        )}

        {/* Thinking dots */}
        {isThinking && (
          <g fill="var(--accent)" opacity="0.8">
            <circle cx="92" cy="28" r="3" />
            <circle cx="100" cy="21" r="4.2" />
            <circle cx="109" cy="14" r="2.6" />
          </g>
        )}

        {/* Little feet */}
        <ellipse cx="47" cy="99" rx="9" ry="5" fill="#18181b" />
        <ellipse cx="73" cy="99" rx="9" ry="5" fill="#18181b" />

        {/* Headphone band (behind body) */}
        {accessory === 'headphones' && (
          <path
            d="M27 56 C27 28, 93 28, 93 56"
            stroke="#18181b"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Cute rounded note body */}
        <rect
          x="29"
          y="34"
          width="62"
          height="62"
          rx="28"
          fill="var(--accent)"
        />

        {/* Subtle glossy highlight */}
        <ellipse
          cx="46"
          cy="47"
          rx="11"
          ry="5.5"
          transform="rotate(-18 46 47)"
          fill="#ffffff"
          opacity="0.24"
        />

        {/* Cozy belly patch */}
        <ellipse cx="60" cy="79" rx="18" ry="12" fill="#ffffff" opacity="0.16" />

        {/* Headphone ear cups */}
        {accessory === 'headphones' && (
          <g>
            <rect x="20" y="50" width="12" height="22" rx="6" fill="#18181b" />
            <rect x="88" y="50" width="12" height="22" rx="6" fill="#18181b" />
            <rect x="23" y="54" width="4" height="14" rx="2" fill="#fbbf24" />
            <rect x="93" y="54" width="4" height="14" rx="2" fill="#fbbf24" />
          </g>
        )}

        {/* Optional musical crown / beanie accessory */}
        {accessory === 'crown' && (
          <path
            d="M42 36 L45 21 L54 29 L60 18 L66 29 L75 21 L78 36 Z"
            fill="#fbbf24"
            stroke="#d97706"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}

        {accessory === 'cap' && (
          <g>
            <path d="M36 40 C36 22, 84 22, 84 40 Z" fill="#18181b" />
            <path d="M62 39 H92 C92 43, 86 45, 72 44 Z" fill="#18181b" />
            <circle cx="60" cy="24" r="3.5" fill="#fbbf24" />
          </g>
        )}

        {/* Eyes */}
        {mood === 'celebrate' ? (
          <g stroke="#18181b" strokeWidth="3.8" strokeLinecap="round" fill="none">
            <path d="M41 59 Q47 52 53 59" />
            <path d="M67 59 Q73 52 79 59" />
          </g>
        ) : (
          <g>
            <circle cx="46" cy="59" r="7.5" fill="#ffffff" />
            <circle cx="74" cy="59" r="7.5" fill="#ffffff" />
            <circle cx={isThinking ? 48 : 47} cy={isThinking ? 57 : 59} r="3.8" fill="#18181b" />
            <circle cx={isThinking ? 76 : 75} cy={isThinking ? 57 : 59} r="3.8" fill="#18181b" />
            <circle cx="48.5" cy="57.2" r="1.4" fill="#ffffff" />
            <circle cx="76.5" cy="57.2" r="1.4" fill="#ffffff" />
          </g>
        )}

        {/* Rosy cheeks */}
        <ellipse cx="38" cy="67" rx="4.5" ry="2.8" fill="#fb7185" opacity="0.55" />
        <ellipse cx="82" cy="67" rx="4.5" ry="2.8" fill="#fb7185" opacity="0.55" />

        {/* Expressive beak / smile */}
        {isEncouraging ? (
          <path
            d="M52 71 Q60 76 68 71"
            stroke="#fbbf24"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        ) : isThinking ? (
          <path
            d="M54 72 H66"
            stroke="#fbbf24"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M52 68 Q60 79 68 68"
            fill="#fbbf24"
            stroke="#d97706"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </div>
  )
}
