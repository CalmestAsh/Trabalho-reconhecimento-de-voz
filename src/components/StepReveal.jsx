import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useDeckState } from '../deck/DeckContext.jsx'

/**
 * Reveals/animates its children once the deck's current step reaches `at`.
 * Going backwards animates them back out. Keeps elements mounted so layout
 * stays stable; just toggles opacity/transform.
 */
export default function StepReveal({ at = 1, children, y = 28, className = '', as: Tag = 'div', style }) {
  const { step } = useDeckState()
  const ref = useRef(null)
  const shown = useRef(false)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const visible = step >= at
    if (visible && !shown.current) {
      shown.current = true
      gsap.fromTo(
        el,
        { opacity: 0, y, scale: 0.98, filter: 'blur(8px)' },
        { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out' }
      )
    } else if (!visible && shown.current) {
      shown.current = false
      gsap.to(el, { opacity: 0, y, scale: 0.98, filter: 'blur(8px)', duration: 0.35, ease: 'power2.in' })
    }
  }, [step, at, y])

  return (
    <Tag ref={ref} className={className} style={{ opacity: 0, ...style }}>
      {children}
    </Tag>
  )
}
