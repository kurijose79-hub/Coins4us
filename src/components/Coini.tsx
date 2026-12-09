type Mood = 'happy' | 'sad' | 'wow' | 'think'

/** Coini, la mascota: una moneda con lentes de sol opcionales. */
export function Coini({ size = 96, mood = 'happy', className = '' }: { size?: number; mood?: Mood; className?: string }) {
  const mouth =
    mood === 'happy' ? <path d="M38 64 Q50 76 62 64" stroke="#7c2d12" strokeWidth="4" fill="none" strokeLinecap="round" />
    : mood === 'sad' ? <path d="M38 70 Q50 60 62 70" stroke="#7c2d12" strokeWidth="4" fill="none" strokeLinecap="round" />
    : mood === 'wow' ? <ellipse cx="50" cy="67" rx="6" ry="7" fill="#7c2d12" />
    : <path d="M40 67 L60 65" stroke="#7c2d12" strokeWidth="4" strokeLinecap="round" />
  return (
    <svg viewBox="0 0 100 110" width={size} height={size * 1.1} className={className} aria-hidden="true">
      <ellipse cx="50" cy="104" rx="26" ry="5" fill="#000" opacity="0.12" />
      <circle cx="50" cy="52" r="46" fill="#d97706" />
      <circle cx="50" cy="48" r="46" fill="#fbbf24" />
      <circle cx="50" cy="48" r="37" fill="#fcd34d" stroke="#f59e0b" strokeWidth="3" strokeDasharray="4 5" />
      <path d="M22 30 Q30 18 44 15" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7" />
      {mood === 'think' ? (
        <>
          <circle cx="38" cy="44" r="5" fill="#7c2d12" />
          <circle cx="62" cy="44" r="5" fill="#7c2d12" />
          <circle cx="40" cy="42" r="1.6" fill="#fff" />
          <circle cx="64" cy="42" r="1.6" fill="#fff" />
        </>
      ) : (
        <>
          <ellipse cx="38" cy="45" rx="6" ry={mood === 'wow' ? 8 : 7} fill="#fff" />
          <ellipse cx="62" cy="45" rx="6" ry={mood === 'wow' ? 8 : 7} fill="#fff" />
          <circle cx="39" cy="46" r="3.6" fill="#1f2937" />
          <circle cx="63" cy="46" r="3.6" fill="#1f2937" />
          <circle cx="40" cy="44.5" r="1.2" fill="#fff" />
          <circle cx="64" cy="44.5" r="1.2" fill="#fff" />
        </>
      )}
      {mood === 'sad' && <path d="M30 36 L44 39 M70 36 L56 39" stroke="#7c2d12" strokeWidth="3" strokeLinecap="round" />}
      <circle cx="28" cy="58" r="5" fill="#fb7185" opacity="0.45" />
      <circle cx="72" cy="58" r="5" fill="#fb7185" opacity="0.45" />
      {mouth}
    </svg>
  )
}
