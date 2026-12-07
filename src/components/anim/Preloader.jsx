import { useEffect, useState } from 'react'

const WORDS = [
  { text: 'Keynotes', className: 'text-blue-light' },
  { text: 'Labs', className: 'text-purple-light' },
  { text: 'Exhibits', className: 'text-gold-light' },
  { text: 'Music', className: 'text-ember' },
]

export default function Preloader() {
  const [done, setDone] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 1950)
    return () => clearTimeout(timer)
  }, [])
  if (done) return null

  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-stairs">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} style={{ '--i': i }} />
        ))}
      </div>
      <div className="preloader-words font-sans">
        {WORDS.map((word, i) => (
          <span key={word.text} className={`preloader-word ${word.className}`} style={{ '--i': i }}>
            {word.text}
          </span>
        ))}
        <span className="preloader-word preloader-final text-cream">LUMINA FEST</span>
      </div>
    </div>
  )
}
