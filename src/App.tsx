import { motion, useReducedMotion } from 'framer-motion'
import { Triforce } from './components/Triforce'
import { FloatingParticles } from './components/FloatingParticles'

function SwordIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L11.5 8H12.5L12 2Z" />
      <path d="M12 8L11 10H13L12 8Z" />
      <path d="M11 10L10.5 12H13.5L13 10H11Z" />
      <path d="M10.5 12L10 22H14L13.5 12H10.5Z" />
      <rect x="9" y="10" width="6" height="1" />
      <rect x="8" y="11" width="8" height="0.5" />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function App() {
  const shouldReduceMotion = useReducedMotion()

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.0 + i * 0.08,
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1] as const,
      },
    }),
  }

  const text = 'Hi Ian'
  const letters = text.split('')

  return (
    <div className="page">
      <FloatingParticles />

      <div className="scanline-overlay" aria-hidden="true" />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <motion.div
            className="triforce-container"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <Triforce />
          </motion.div>

          <h1 className="hero-title" aria-label={text}>
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={shouldReduceMotion ? {} : letterVariants}
                initial={shouldReduceMotion ? {} : 'hidden'}
                animate={shouldReduceMotion ? {} : 'visible'}
                style={{ display: 'inline-block' }}
              >
                {letter === ' ' ? ' ' : letter}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="hero-subtitle"
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            animate={shouldReduceMotion ? {} : { opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.6 }}
          >
            The Triforce of Friendship awaits.
          </motion.p>
        </div>

        <motion.div
          className="scroll-indicator"
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          animate={shouldReduceMotion ? {} : { opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          <ChevronDown />
        </motion.div>
      </section>

      {/* Second Section */}
      <motion.section
        className="quest-section"
        initial={shouldReduceMotion ? {} : { opacity: 0, y: 40 }}
        whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="quest-card">
          <h2 className="quest-heading">A New Quest Begins</h2>
          <p className="quest-text">
            Legends speak of a hero who would unite the three golden triangles of courage, wisdom, and power.
            Ian, your journey through the realm of Hyrule has only just begun. Ancient prophecies foretold
            your arrival, and the Master Sword awaits its chosen champion.
          </p>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-icons">
            <SwordIcon />
            <span className="footer-shield">⚔</span>
            <SwordIcon />
          </div>
          <p className="footer-text">Protected by the Hylian Shield</p>
        </div>
      </footer>
    </div>
  )
}
