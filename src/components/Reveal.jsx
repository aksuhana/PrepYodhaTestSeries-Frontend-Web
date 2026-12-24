import { useEffect, useRef, useState } from 'react'

// Fades content in the first time it scrolls into view.
export default function Reveal({ children, delay = 0 }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); observer.disconnect() }
    }, { threshold: 0.15 })
    observer.observe(ref.current)
    return () => { observer.disconnect() }
  }, [])
  return (
    <div ref={ref} className={shown ? 'reveal shown' : 'reveal'} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}
