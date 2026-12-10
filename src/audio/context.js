let ctx, filter, recordOut

export function getCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    filter = ctx.createBiquadFilter()
    filter.type = 'allpass'
    filter.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

// Tous les sons passent par ce nœud (filtre général)
export function getMaster() {
  getCtx()
  return filter
}

export function setFilter({ type, amount, q }) {
  const f = getMaster()
  f.type = type
  f.frequency.value = 100 * Math.pow(120, amount) // 100 Hz à 12 kHz
  f.Q.value = q
}

export function getRecordStream() {
  if (!recordOut) {
    recordOut = getCtx().createMediaStreamDestination()
    filter.connect(recordOut)
  }
  return recordOut.stream
}
