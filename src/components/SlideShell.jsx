import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Wraps each slide. On mount (slides remount via key={slideIndex}), it runs a
 * strong staggered entrance for any element carrying the `.anim` class.
 * `center` toggles centered layout.
 */
export default function SlideShell({ children, center = false, direction = 1, className = '' }) {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = root.current.querySelectorAll('.anim')
      gsap.set(root.current, { opacity: 0 })
      gsap.to(root.current, { opacity: 1, duration: 0.4, ease: 'power2.out' })
      gsap.from(items, {
        y: 42 * Math.sign(direction || 1),
        opacity: 0,
        filter: 'blur(10px)',
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.09,
        delay: 0.05,
      })
    }, root)
    return () => ctx.revert()
  }, [direction])

  return (
    <section ref={root} className={`slide${center ? ' slide--center' : ''}${className ? ` ${className}` : ''}`}>
      {children}
    </section>
  )
}
