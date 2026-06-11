import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'
import { Icon } from './Icons'

export default function ScrollTop() {
  const [show, setShow] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 600))

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          className="scroll-top"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ y: -4 }}
        >
          <Icon name="arrow-down" size={20} style={{ transform: 'rotate(180deg)' }} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
