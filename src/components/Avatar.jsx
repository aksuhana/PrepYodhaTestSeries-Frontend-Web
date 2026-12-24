const HUES = ['#5b3df5', '#e8590c', '#0ca678', '#1c7ed6', '#c2255c', '#0b7285']

export default function Avatar({ name = '', photo = '', size = 40 }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '🙂'
  const hue = HUES[[...name].reduce((n, c) => n + c.charCodeAt(0), 0) % HUES.length]
  return (
    <span className="avatar" style={{ width: size, height: size, fontSize: size * 0.4, background: `linear-gradient(135deg, ${hue}, #1b1045)` }}>
      {photo ? <img src={photo} alt={name ? `${name}'s photo` : 'Your photo'} /> : initials}
    </span>
  )
}
