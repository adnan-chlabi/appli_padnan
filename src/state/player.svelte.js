import { beat } from './beat.svelte.js'
import { song } from './song.svelte.js'
import { play } from '../audio/play.js'
import { getCtx } from '../audio/context.js'

// mode : null (arrêt), 'pad' (boucle) ou 'song' (les boîtes à la suite)
export const player = $state({ mode: null, current: -1, box: -1 })

let step = 0
let box = 0
let timer

function tick() {
  let tracks = beat.tracks
  let length = beat.length
  if (player.mode === 'song') {
    const filled = song.boxes.map((b, i) => (b ? i : -1)).filter((i) => i >= 0)
    if (!filled.length) return stop()
    let i = filled.find((n) => n >= box) ?? filled[0]
    box = i
    player.box = i
    tracks = song.boxes[i].tracks
    length = tracks[0]?.steps.length ?? 8
  }
  const s = step % length
  player.current = s
  tracks.forEach((t) => t.steps[s] && play(t.id, t.vol ?? 1))
  step = s + 1
  if (step >= length) {
    step = 0
    box++
  }
  timer = setTimeout(tick, 60000 / beat.bpm / 2)
}

export function stop() {
  clearTimeout(timer)
  Object.assign(player, { mode: null, current: -1, box: -1 })
}

export function toggleRun(mode) {
  getCtx()
  const same = player.mode === mode
  stop()
  if (same) return
  player.mode = mode
  step = box = 0
  tick()
}
