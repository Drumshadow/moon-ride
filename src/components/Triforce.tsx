import { motion } from 'framer-motion'

export function Triforce() {
  return (
    <motion.svg
      width="120"
      height="104"
      viewBox="0 0 120 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      style={{ filter: 'drop-shadow(0 0 20px rgba(212, 175, 55, 0.6))' }}
    >
      {/* Top triangle */}
      <motion.path
        d="M60 0 L90 52 L30 52 Z"
        fill="#D4AF37"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Bottom left triangle */}
      <motion.path
        d="M30 52 L60 104 L0 104 Z"
        fill="#D4AF37"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      />
      {/* Bottom right triangle */}
      <motion.path
        d="M90 52 L120 104 L60 104 Z"
        fill="#D4AF37"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      />
    </motion.svg>
  )
}
