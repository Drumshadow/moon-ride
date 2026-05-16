import { motion, useReducedMotion } from 'framer-motion'

interface Particle {
  id: number
  x: number
  size: number
  duration: number
  delay: number
  isGreen: boolean
}

const particles: Particle[] = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  size: Math.random() * 3 + 2,
  duration: Math.random() * 12 + 8,
  delay: Math.random() * 5,
  isGreen: Math.random() > 0.7,
}))

export function FloatingParticles() {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return null
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
      }}
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          style={{
            position: 'absolute',
            left: `${particle.x}%`,
            bottom: '-10px',
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            borderRadius: '50%',
            backgroundColor: particle.isGreen ? '#00A36C' : '#D4AF37',
            boxShadow: particle.isGreen
              ? '0 0 10px rgba(0, 163, 108, 0.8)'
              : '0 0 10px rgba(212, 175, 55, 0.8)',
          }}
          animate={{
            y: [0, -window.innerHeight - 100],
            x: [0, Math.random() * 40 - 20],
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
