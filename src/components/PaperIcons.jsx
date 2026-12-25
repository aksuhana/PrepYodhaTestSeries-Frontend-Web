// Line icons for the question paper and answer keys, drawn on a 24×24 grid.
const PATHS = {
  paper: 'M7 3h7l5 5v13H7zM14 3v5h5M10 12h6M10 16h6M10 8h2',
  yours: 'M11 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3.500 21c0-4 3.400-7 7.500-7M15 18.500l2.200 2.200 4.300-4.400',
  correct: 'M12 3l8 3v6c0 4.500-3.200 7.600-8 9-4.800-1.400-8-4.500-8-9V6zM8.500 12l2.500 2.500 4.500-5',
  compare: 'M8 3L4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4',
  print: 'M7 9V3h10v6M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v7H7z',
  close: 'M6 6l12 12M18 6L6 18',
}

export default function PaperIcon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}
