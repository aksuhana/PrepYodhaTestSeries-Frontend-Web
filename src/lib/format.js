// Elapsed time as "2m 5s" in the reader's language. `t` is the translator from useLang().
export const mmss = (t, s) => (s >= 60 ? t('{m}m {s}s', { m: Math.floor(s / 60), s: s % 60 }) : t('{s}s', { s }))
