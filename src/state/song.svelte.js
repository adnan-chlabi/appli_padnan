const KEY = 'beatpad-instru'

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [null, null, null, null]
  } catch {
    return [null, null, null, null]
  }
}

export const song = $state({ boxes: read() })

export function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(song.boxes))
  } catch {}
}
