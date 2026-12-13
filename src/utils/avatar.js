// Deterministically turns a name into a neon gradient + initials, so every
// artist/track/podcast gets a distinct, good-looking "cover" with zero
// external image requests — nothing to fail to load.

const HUE_PAIRS = [
  [320, 260], // magenta -> violet
  [190, 260], // cyan -> violet
  [330, 200], // magenta -> cyan
  [270, 200], // violet -> cyan
  [30, 320],  // amber -> magenta
  [190, 330], // cyan -> magenta
]

function hashString(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

export function gradientFor(name) {
  const hash = hashString(name)
  const [h1, h2] = HUE_PAIRS[hash % HUE_PAIRS.length]
  const angle = 100 + (hash % 60)
  return `linear-gradient(${angle}deg, hsl(${h1} 90% 58%), hsl(${h2} 70% 30%))`
}

export function initialsFor(name) {
  const parts = name.trim().split(/\s+/)
  const first = parts[0]?.[0] || ''
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}
