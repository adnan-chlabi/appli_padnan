<script>
  import { beat, clear } from '../state/beat.svelte.js'
  import { player, toggleRun } from '../state/player.svelte.js'
  import { save } from '../state/saves.svelte.js'
  import { startRecording, stopRecording } from '../audio/recorder.js'

  let recording = $state(false)

  function saveBeat() {
    const name = prompt('Nom du beat ?')?.trim()
    if (name && !save(name, beat)) alert('Sauvegarde impossible sur cet appareil.')
  }

  function toggleRecord() {
    if (recording) stopRecording()
    else {
      startRecording()
      if (player.mode !== 'pad') toggleRun('pad')
    }
    recording = !recording
  }
</script>

<div class="row">
  <button class="btn" onclick={saveBeat}>Sauvegarder</button>
  <button class="btn" class:rec={recording} onclick={toggleRecord}>{recording ? 'Finir l’audio' : 'Enregistrer l’audio'}</button>
  <button class="btn" onclick={clear}>Effacer</button>
</div>
<button class="play" onclick={() => toggleRun('pad')}>{player.mode === 'pad' ? 'Arrêter' : 'Lecture'}</button>

<style>
  .btn { flex: 1; }
  .rec { background: var(--accent); }
  .play {
    padding: 16px; border: 0; border-radius: 6px; font-size: 18px; font-weight: 800;
    background: var(--accent);
  }
</style>
