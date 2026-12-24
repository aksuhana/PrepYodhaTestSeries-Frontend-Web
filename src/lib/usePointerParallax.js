import { useEffect } from 'react'

// Sets --mx and --my (-0.5..0.5, pointer inside the element) and --y (page scroll) on the element.
export default function usePointerParallax(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let mx = 0
    let my = 0
    const paint = () => {
      frame = 0
      el.style.setProperty('--mx', mx)
      el.style.setProperty('--my', my)
      el.style.setProperty('--y', Math.min(window.scrollY, 900))
    }
    const schedule = () => { frame ||= requestAnimationFrame(paint) }
    const move = (e) => {
      const box = el.getBoundingClientRect()
      mx = ((e.clientX - box.left) / box.width - 0.5).toFixed(3)
      my = ((e.clientY - box.top) / box.height - 0.5).toFixed(3)
      schedule()
    }
    const leave = () => { mx = 0; my = 0; schedule() }
    paint()
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', schedule)
    }
  }, [ref])
}
