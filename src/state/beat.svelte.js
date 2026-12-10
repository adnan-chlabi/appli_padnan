import { STEPS } from '../data/instruments.js'
import { presets } from '../data/presets.js'
import { play } from '../audio/play.js'
import { getCtx } from '../audio/context.js'

const copy = (tracks) => tracks.map((t) => ({ id: t.id, steps: [...t.steps] }))

export const beat = $state({ tracks: [], bpm: 100, running: false, current: -1 })

let step = 0
let timer

export function load(p) {
  beat.tracks = copy(p.tracks)
  beat.bpm = p.bpm
}

export function toggle(i, j) {
  const t = beat.tracks[i]
  t.steps[j] = t.steps[j] ? 0 : 1
  if (t.steps[j]) play(t.id)
}

export const addTrack = (id) => beat.tracks.push({ id, steps: Array(STEPS).fill(0) })
export const removeTrack = (i) => beat.tracks.splice(i, 1)
export const clear = () => beat.tracks.forEach((t) => t.steps.fill(0))

function tick() {
  beat.current = step
  beat.tracks.forEach((t) => t.steps[step] && play(t.id))
  step = (step + 1) % STEPS
  timer = setTimeout(tick, 60000 / beat.bpm / 2)
}

export function toggleRun() {
  getCtx()
  beat.running = !beat.running
  if (beat.running) {
    step = 0
    tick()
  } else {
    clearTimeout(timer)
    beat.current = -1
  }
}
