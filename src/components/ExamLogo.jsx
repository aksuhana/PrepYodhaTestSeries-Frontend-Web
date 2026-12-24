// Logo files are picked up by name: src/assets/logos/<exam id>.png (or svg, jpg, webp).
const files = import.meta.glob('../assets/logos/*.{png,svg,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })
const LOGOS = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]))

export default function ExamLogo({ exam, size = 26 }) {
  const src = LOGOS[exam.id]
  return src
    ? <img className="exam-logo" src={src} width={size} height={size} alt="" />
    : <span className="emoji" style={{ fontSize: size }} aria-hidden="true">{exam.icon}</span>
}
