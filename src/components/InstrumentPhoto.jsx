/**
 * Crisp, studio-grade vector illustration for each instrument.
 * Works 100% offline with zero broken external image links.
 */
export default function InstrumentPhoto({ id, name, accent = '#4c42d9' }) {
  return (
    <div
      className="instrument-photo"
      style={{
        background: `linear-gradient(135deg, ${accent}, #18181b)`,
      }}
      role="img"
      aria-label={`${name} illustration`}
    >
      <svg viewBox="0 0 80 80" width="60" height="60" fill="none">
        {(id === 'piano' || id === 'electric-piano') && (
          <g>
            <rect x="10" y="22" width="60" height="36" rx="5" fill="#ffffff" />
            <path
              d="M22 22v36M34 22v36M46 22v36M58 22v36"
              stroke="#cbd5e1"
              strokeWidth="1.8"
            />
            <rect x="18" y="22" width="8" height="22" rx="1.5" fill="#18181b" />
            <rect x="30" y="22" width="8" height="22" rx="1.5" fill="#18181b" />
            <rect x="54" y="22" width="8" height="22" rx="1.5" fill="#18181b" />
            {id === 'electric-piano' && (
              <rect x="10" y="16" width="60" height="7" rx="3" fill="#fbbf24" />
            )}
          </g>
        )}

        {(id === 'acoustic-guitar' || id === 'electric-guitar') && (
          <g transform="rotate(-32 40 40)">
            <rect x="36" y="10" width="8" height="34" rx="2" fill="#f8fafc" />
            <rect x="34" y="6" width="12" height="7" rx="2" fill="#fbbf24" />
            <ellipse
              cx="40"
              cy="52"
              rx={id === 'acoustic-guitar' ? 16 : 14}
              ry="14"
              fill={id === 'acoustic-guitar' ? '#fde68a' : '#fda4af'}
            />
            <ellipse cx="40" cy="40" rx="11" ry="9" fill={id === 'acoustic-guitar' ? '#fde68a' : '#fda4af'} />
            <circle cx="40" cy="48" r="5" fill="#18181b" />
            <path d="M38 14v40M42 14v40" stroke="#18181b" strokeWidth="1" opacity="0.55" />
          </g>
        )}

        {(id === 'violin' || id === 'cello') && (
          <g>
            <rect x="37" y="9" width="6" height="22" rx="2" fill="#fde68a" />
            <ellipse cx="40" cy="36" rx={id === 'cello' ? 12 : 9.5} ry="9" fill="#f59e0b" />
            <ellipse cx="40" cy="52" rx={id === 'cello' ? 16 : 12.5} ry="13" fill="#f59e0b" />
            <path d="M38 12v50M42 12v50" stroke="#18181b" strokeWidth="1.2" opacity="0.65" />
            <line x1="16" y1="60" x2="64" y2="26" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
            {id === 'cello' && <line x1="40" y1="65" x2="40" y2="75" stroke="#ffffff" strokeWidth="2.5" />}
          </g>
        )}

        {id === 'flute' && (
          <g transform="rotate(-24 40 40)">
            <rect x="8" y="36" width="64" height="8" rx="4" fill="#f8fafc" />
            <circle cx="24" cy="40" r="2.2" fill="#18181b" />
            <circle cx="34" cy="40" r="2.2" fill="#18181b" />
            <circle cx="44" cy="40" r="2.2" fill="#18181b" />
            <circle cx="54" cy="40" r="2.2" fill="#18181b" />
          </g>
        )}

        {id === 'clarinet' && (
          <g transform="rotate(24 40 40)">
            <rect x="35" y="10" width="10" height="48" rx="3" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
            <path d="M32 58 L48 58 L54 70 L26 70 Z" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="40" cy="24" r="2" fill="#fbbf24" />
            <circle cx="40" cy="34" r="2" fill="#fbbf24" />
            <circle cx="40" cy="44" r="2" fill="#fbbf24" />
          </g>
        )}

        {id === 'saxophone' && (
          <g>
            <path
              d="M28 16 C32 14, 38 14, 38 22 L38 50 C38 62, 54 62, 54 48 L54 40"
              stroke="#fbbf24"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse cx="54" cy="38" rx="9" ry="5" fill="#fde68a" />
            <circle cx="38" cy="30" r="2" fill="#18181b" />
            <circle cx="38" cy="40" r="2" fill="#18181b" />
          </g>
        )}

        {id === 'trumpet' && (
          <g>
            <rect x="14" y="34" width="38" height="10" rx="5" fill="#fbbf24" />
            <path d="M52 34 L68 22 L68 56 L52 44 Z" fill="#fde68a" />
            <rect x="30" y="24" width="4" height="12" rx="1.5" fill="#ffffff" />
            <rect x="37" y="24" width="4" height="12" rx="1.5" fill="#ffffff" />
            <rect x="44" y="24" width="4" height="12" rx="1.5" fill="#ffffff" />
          </g>
        )}
      </svg>
    </div>
  )
}
