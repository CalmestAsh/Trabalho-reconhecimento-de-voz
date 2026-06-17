import { useCallback, useEffect, useReducer, useRef } from 'react'

/**
 * Deck navigation controller.
 * State = { slideIndex, step, direction }. Each slide declares its step count.
 * ArrowRight: advance step; when steps exhausted -> next slide (step 0).
 * ArrowLeft: reverse step; when at step 0 -> previous slide at its last step.
 */
function makeReducer(slides) {
  const stepsOf = (i) => Math.max(1, slides[i]?.steps ?? 1)
  return function reducer(state, action) {
    const { slideIndex, step } = state
    if (action === 'next') {
      if (step < stepsOf(slideIndex) - 1) {
        return { slideIndex, step: step + 1, direction: 1 }
      }
      if (slideIndex < slides.length - 1) {
        return { slideIndex: slideIndex + 1, step: 0, direction: 1 }
      }
      return { ...state, direction: 1 }
    }
    if (action === 'prev') {
      if (step > 0) {
        return { slideIndex, step: step - 1, direction: -1 }
      }
      if (slideIndex > 0) {
        const target = slideIndex - 1
        return { slideIndex: target, step: stepsOf(target) - 1, direction: -1 }
      }
      return { ...state, direction: -1 }
    }
    if (action && action.type === 'goto') {
      const max = stepsOf(slideIndex) - 1
      const target = Math.max(0, Math.min(max, action.step))
      if (target === step) return state
      return { slideIndex, step: target, direction: target > step ? 1 : -1 }
    }
    return state
  }
}

export function useDeck(slides) {
  const reducer = useRef(makeReducer(slides)).current
  const [state, dispatch] = useReducer(reducer, {
    slideIndex: 0,
    step: 0,
    direction: 1,
  })
  const lock = useRef(false)

  const next = useCallback(() => dispatch('next'), [])
  const prev = useCallback(() => dispatch('prev'), [])
  const goto = useCallback((step) => dispatch({ type: 'goto', step }), [])

  useEffect(() => {
    const onKey = (e) => {
      const fwd = ['ArrowRight', 'PageDown', ' ', 'Spacebar']
      const back = ['ArrowLeft', 'PageUp']
      if (fwd.includes(e.key)) {
        e.preventDefault()
        if (lock.current) return
        lock.current = true
        next()
        setTimeout(() => (lock.current = false), 110)
      } else if (back.includes(e.key)) {
        e.preventDefault()
        if (lock.current) return
        lock.current = true
        prev()
        setTimeout(() => (lock.current = false), 110)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  return {
    slideIndex: state.slideIndex,
    step: state.step,
    direction: state.direction,
    totalSlides: slides.length,
    steps: Math.max(1, slides[state.slideIndex]?.steps ?? 1),
    notes: slides[state.slideIndex]?.notes ?? null,
    next,
    prev,
    goto,
  }
}
