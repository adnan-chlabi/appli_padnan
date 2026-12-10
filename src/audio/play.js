import { getCtx } from './context.js'
import { tone, noise, setLevel } from './synths.js'

const sounds = {
  kick: (t) => tone(t, { freq: 150, end: 40, dur: 0.3, vol: 1 }),
  snare: (t) => {
    noise(t, { dur: 0.18, highpass: 1500, vol: 0.6 })
    tone(t, { freq: 220, dur: 0.1, type: 'triangle', vol: 0.4 })
  },
  hat: (t) => noise(t, { dur: 0.05, highpass: 7000, vol: 0.3 }),
  openhat: (t) => noise(t, { dur: 0.3, highpass: 6000, vol: 0.25 }),
  clap: (t) => [0, 0.015, 0.03].forEach((d) => noise(t + d, { dur: 0.1, highpass: 1000, vol: 0.4 })),
  shaker: (t) => noise(t, { dur: 0.09, highpass: 4500, vol: 0.2 }),
  tom: (t) => tone(t, { freq: 200, end: 90, dur: 0.3, vol: 0.7 }),
  rim: (t) => tone(t, { freq: 800, dur: 0.04, type: 'square', vol: 0.25 }),
  cowbell: (t) => [540, 800].forEach((freq) => tone(t, { freq, dur: 0.2, type: 'square', vol: 0.15 })),
  bass: (t) => tone(t, { freq: 55, dur: 0.35, type: 'sawtooth', vol: 0.35 }),
  synth: (t) => tone(t, { freq: 440, dur: 0.18, type: 'square', vol: 0.15 }),
  bell: (t) => [880, 1320].forEach((freq) => tone(t, { freq, dur: 0.6, vol: 0.2 }))
}

export function play(id, vol = 1) {
  if (!vol) return
  setLevel(vol)
  sounds[id]?.(getCtx().currentTime)
}
