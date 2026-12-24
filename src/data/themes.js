// One accent colour per category, used on cards and chips.
export const COLORS = {
  Bihar: '#e8590c', Teaching: '#0ca678', Railways: '#1c7ed6', SSC: '#7048e8', Banking: '#0b7285', UPSC: '#c2255c',
  'State PSC': '#a67c00', Defence: '#2b8a3e', Engineering: '#495057', Entrance: '#d6336c', Management: '#5f3dc4',
}
export const accent = (category) => ({ '--c': COLORS[category] ?? '#5b3df5' })
