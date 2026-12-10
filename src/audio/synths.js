import { getCtx, getMaster } from './context.js'

function envelope(t, dur, vol) {
  const g = getCtx().createGain()
  g.gain.setValueAtTime(vol * level, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + dur)
  g.connect(getMaster())
  return g
}

let level = 1
export const setLevel = (v) => (level = v)

export function tone(t, { freq, end, dur, type = 'sine', vol }) {
  const o = getCtx().createOscillator()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (end) o.frequency.exponentialRampToValueAtTime(end, t + dur)
  o.connect(envelope(t, dur, vol))
  o.start(t)
  o.stop(t + dur)
}

export function noise(t, { dur, highpass, vol }) {
  const c = getCtx()
  const buf = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const src = c.createBufferSource()
  const f = c.createBiquadFilter()
  src.buffer = buf
  f.type = 'highpass'
  f.frequency.value = highpass
  src.connect(f).connect(envelope(t, dur, vol))
  src.start(t)
}
