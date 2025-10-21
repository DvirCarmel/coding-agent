import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'

type SplashProps = {
  show: boolean
  onComplete: () => void
  minDurationMs?: number
}

export function Splash({ show, onComplete, minDurationMs = 2200 }: SplashProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tlRef.current = tl

      tl.fromTo(
        '.wc-ring',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, stagger: 0.08 }
      )
        .fromTo(
          '.wc-dot',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.04 },
          '-=0.4'
        )
        .fromTo(
          '.wc-letter',
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.06 },
          '-=0.2'
        )
    }, containerRef)

    const timer = setTimeout(() => onComplete(), minDurationMs)

    return () => {
      clearTimeout(timer)
      ctx.revert()
      if (tlRef.current) tlRef.current.kill()
    }
  }, [minDurationMs, onComplete])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          ref={containerRef}
          className="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <div className="splash-bg" />
          <div className="splash-inner">
            <div className="wc-logo" aria-label="wecare">
              <div className="wc-rings">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="wc-ring" />
                ))}
              </div>
              <div className="wc-dots">
                {Array.from({ length: 14 }).map((_, i) => (
                  <div key={i} className="wc-dot" />
                ))}
              </div>
              <div className="wc-word" aria-hidden>
                {['w', 'e', 'c', 'a', 'r', 'e'].map((l, i) => (
                  <span className="wc-letter" key={i}>
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Splash
