import { getRecordStream } from './context.js'

let rec

export function startRecording() {
  const chunks = []
  rec = new MediaRecorder(getRecordStream())
  rec.ondataavailable = (e) => chunks.push(e.data)
  rec.onstop = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }))
    a.download = `mon-beat.${rec.mimeType.includes('mp4') ? 'm4a' : 'webm'}`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  rec.start()
}

export const stopRecording = () => rec?.stop()
