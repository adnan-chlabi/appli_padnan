const KEY = 'beatpad-saves'

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? []
  } catch {
    return []
  }
}

export const saves = $state({ list: read() })

function write() {
  try {
    localStorage.setItem(KEY, JSON.stringify(saves.list))
    return true
  } catch {
    return false
  }
}

export function save(name, { tracks, bpm }) {
  saves.list.unshift({ id: Date.now(), name, bpm, tracks: $state.snapshot(tracks) })
  return write()
}

export function remove(id) {
  saves.list = saves.list.filter((s) => s.id !== id)
  write()
}
