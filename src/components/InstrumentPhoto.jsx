/**
 * Studio-grade vector illustration for each instrument.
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
            <rect x="8" y="21" width="64" height="39" rx="6" fill="#0f172a" opacity="0.35" />
            <rect x="9" y="19" width="62" height="38" rx="5" fill="#ffffff" />
            <path
              d="M21 19v38M33 19v38M45 19v38M57 19v38"
              stroke="#cbd5e1"
              strokeWidth="1.8"
            />
            <rect x="17" y="19" width="8" height="23" rx="1.8" fill="#18181b" />
            <rect x="29" y="19" width="8" height="23" rx="1.8" fill="#18181b" />
            <rect x="53" y="19" width="8" height="23" rx="1.8" fill="#18181b" />
            <rect x="9" y="54" width="62" height="3" rx="1.5" fill="#e2e8f0" />
            {id === 'electric-piano' && (
              <g>
                <rect x="9" y="12" width="62" height="8" rx="3" fill="#fbbf24" />
                <circle cx="18" cy="16" r="1.8" fill="#18181b" />
                <circle cx="25" cy="16" r="1.8" fill="#18181b" />
                <rect x="54" y="14.5" width="12" height="3" rx="1.5" fill="#18181b" />
              </g>
            )}
          </g>
        )}

        {(id === 'acoustic-guitar' || id === 'electric-guitar') && (
          <g transform="rotate(-32 40 40)">
            <rect x="36" y="10" width="8" height="34" rx="2" fill="#f8fafc" />
            <rect x="33.5" y="5" width="13" height="7.5" rx="2" fill="#fbbf24" />
            <circle cx="32" cy="7.5" r="1.4" fill="#ffffff" />
            <circle cx="48" cy="7.5" r="1.4" fill="#ffffff" />
            <ellipse
              cx="40"
              cy="53"
              rx={id === 'acoustic-guitar' ? 16 : 14}
              ry="14.5"
              fill={id === 'acoustic-guitar' ? '#f59e0b' : '#fb7185'}
            />
            <ellipse
              cx="40"
              cy="40"
              rx={id === 'acoustic-guitar' ? 11.5 : 10}
              ry="9.5"
              fill={id === 'acoustic-guitar' ? '#fde68a' : '#fda4af'}
            />
            {id === 'acoustic-guitar' ? (
              <circle cx="40" cy="48" r="5" fill="#18181b" stroke="#fde68a" strokeWidth="1.5" />
            ) : (
              <g>
                <rect x="33" y="45" width="14" height="4" rx="1.2" fill="#18181b" />
                <rect x="33" y="53" width="14" height="4" rx="1.2" fill="#18181b" />
              </g>
            )}
            <rect x="34" y="60" width="12" height="3" rx="1" fill="#18181b" />
            <path d="M38 12v48M40 12v48M42 12v48" stroke="#18181b" strokeWidth="0.9" opacity="0.55" />
          </g>
        )}

        {(id === 'violin' || id === 'cello') && (
          <g>
            {/* Scroll & neck */}
            <circle cx="40" cy="9" r="3.5" fill="#fde68a" />
            <rect x="37" y="10" width="6" height="20" rx="2" fill="#18181b" />
            {/* Body */}
            <ellipse
              cx="40"
              cy="35"
              rx={id === 'cello' ? 12.5 : 10}
              ry="9.5"
              fill="#d97706"
              stroke="#fde68a"
              strokeWidth="1.4"
            />
            <ellipse
              cx="40"
              cy="53"
              rx={id === 'cello' ? 16.5 : 13}
              ry="13.5"
              fill="#f59e0b"
              stroke="#fde68a"
              strokeWidth="1.4"
            />
            {/* F-holes */}
            <path
              d={id === 'cello' ? 'M31 46 C29 51, 33 55, 31 59' : 'M33 47 C31.5 51, 34.5 54, 33 57'}
              stroke="#18181b"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d={id === 'cello' ? 'M49 46 C51 51, 47 55, 49 59' : 'M47 47 C48.5 51, 45.5 54, 47 57'}
              stroke="#18181b"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Bridge & tailpiece */}
            <rect x="36" y="51" width="8" height="2.4" rx="1" fill="#fde68a" />
            <path d="M38 56 H42 L41 66 H39 Z" fill="#18181b" />
            {/* Strings */}
            <path d="M38 12v44M40 12v44M42 12v44" stroke="#ffffff" strokeWidth="0.9" opacity="0.85" />
            {/* Bow */}
            <line x1="15" y1="62" x2="65" y2="25" stroke="#fde68a" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="16" y1="63.5" x2="64" y2="27" stroke="#ffffff" strokeWidth="1" opacity="0.9" />
            {/* Cello endpin */}
            {id === 'cello' && <line x1="40" y1="66" x2="40" y2="76" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" />}
          </g>
        )}

        {id === 'flute' && (
          <g transform="rotate(-24 40 40)">
            <rect x="8" y="35.5" width="64" height="9" rx="4.5" fill="#f8fafc" />
            <rect x="14" y="35.5" width="4" height="9" fill="#cbd5e1" />
            <circle cx="24" cy="40" r="2.2" fill="#18181b" />
            <circle cx="33" cy="40" r="2.4" fill="#18181b" />
            <circle cx="42" cy="40" r="2.4" fill="#18181b" />
            <circle cx="51" cy="40" r="2.4" fill="#18181b" />
            <circle cx="60" cy="40" r="2.2" fill="#18181b" />
          </g>
        )}

        {id === 'clarinet' && (
          <g transform="rotate(24 40 40)">
            <rect x="35" y="9" width="10" height="49" rx="3" fill="#18181b" stroke="#e2e8f0" strokeWidth="1.4" />
            <path d="M32 58 L48 58 L55 71 L25 71 Z" fill="#18181b" stroke="#e2e8f0" strokeWidth="1.4" />
            <rect x="35" y="18" width="10" height="2.4" fill="#fbbf24" />
            <circle cx="40" cy="27" r="2.2" fill="#fbbf24" />
            <circle cx="40" cy="36" r="2.2" fill="#fbbf24" />
            <circle cx="40" cy="45" r="2.2" fill="#fbbf24" />
          </g>
        )}

        {id === 'saxophone' && (
          <g>
            <path
              d="M27 16 C31 13, 38 14, 38 22 L38 50 C38 64, 56 64, 56 48 L56 38"
              stroke="#fbbf24"
              strokeWidth="8.5"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse cx="56" cy="36" rx="10" ry="5.5" fill="#fde68a" />
            <circle cx="38" cy="29" r="2.1" fill="#18181b" />
            <circle cx="38" cy="38" r="2.1" fill="#18181b" />
            <circle cx="38" cy="47" r="2.1" fill="#18181b" />
          </g>
        )}

        {id === 'trumpet' && (
          <g>
            <rect x="13" y="34" width="39" height="10" rx="5" fill="#fbbf24" />
            <rect x="18" y="42" width="28" height="4.5" rx="2.2" fill="#f59e0b" />
            <path d="M51 34 L68 21 L68 57 L51 44 Z" fill="#fde68a" />
            <rect x="29" y="23" width="4" height="13" rx="1.5" fill="#ffffff" />
            <rect x="36" y="23" width="4" height="13" rx="1.5" fill="#ffffff" />
            <rect x="43" y="23" width="4" height="13" rx="1.5" fill="#ffffff" />
          </g>
        )}
      </svg>
    </div>
  )
}
