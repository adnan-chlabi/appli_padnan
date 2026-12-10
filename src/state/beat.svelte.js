import { presets } from '../data/presets.js'
import { play } from '../audio/play.js'

export const beat = $state({ tracks: [], bpm: 100, length: 8 })

// Répète ou coupe un motif pour obtenir n pas
const resize = (steps, n) => Array.from({ length: n }, (_, j) => steps[j % steps.length] ?? 0)

export function setLength(n) {
  beat.length = n
  beat.tracks.forEach((t) => (t.steps = resize(t.steps, n)))
}

export function load(p) {
  beat.length = p.tracks[0]?.steps.length ?? 8
  beat.tracks = p.tracks.map((t) => ({ id: t.id, vol: t.vol ?? 1, steps: [...t.steps] }))
  beat.bpm = p.bpm
}

export function toggle(i, j) {
  const t = beat.tracks[i]
  t.steps[j] = t.steps[j] ? 0 : 1
  if (t.steps[j]) play(t.id, t.vol)
}

export const addTrack = (id) => beat.tracks.push({ id, vol: 1, steps: Array(beat.length).fill(0) })
export const removeTrack = (i) => beat.tracks.splice(i, 1)
export const clear = () => beat.tracks.forEach((t) => t.steps.fill(0))
