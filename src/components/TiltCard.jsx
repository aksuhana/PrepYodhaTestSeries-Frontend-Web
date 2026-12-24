import { Link } from 'react-router-dom'

// A link tile that tilts toward the pointer. styles.css moves its layers at different depths.
export default function TiltCard({ className = '', style, children, ...props }) {
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', ((e.clientX - box.left) / box.width - 0.5).toFixed(3))
    e.currentTarget.style.setProperty('--py', ((e.clientY - box.top) / box.height - 0.5).toFixed(3))
  }
  const leave = (e) => {
    e.currentTarget.style.removeProperty('--px')
    e.currentTarget.style.removeProperty('--py')
  }
  return (
    <Link {...props} className={`tilt ${className}`} style={style} onPointerMove={move} onPointerLeave={leave}>
      <span className="glow" />
      {children}
    </Link>
  )
}
