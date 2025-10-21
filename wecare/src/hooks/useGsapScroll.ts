import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useGsapScroll() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-animate]')
    )

    const animations: Array<gsap.core.Tween | gsap.core.Timeline> = []

    elements.forEach((el) => {
      const y = Number(el.dataset.animateY || '40')
      const delay = Number(el.dataset.animateDelay || '0')
      const duration = Number(el.dataset.animateDuration || '0.9')
      const ease = (el.dataset.animateEase || 'power3.out') as gsap.EaseString

      const tween = gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          ease,
          delay,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'bottom 60%',
            toggleActions: 'play none none reverse',
          },
        }
      )
      animations.push(tween)
    })

    return () => {
      animations.forEach((a) => a.kill())
      ScrollTrigger.getAll().forEach((st) => st.kill(false))
    }
  }, [])
}
