<script>
  import { presets } from '../data/presets.js'
  import { saves } from '../state/saves.svelte.js'
  import { song, persist } from '../state/song.svelte.js'
  import { beat } from '../state/beat.svelte.js'
  import { player, toggleRun } from '../state/player.svelte.js'
  import { startRecording, stopRecording } from '../audio/recorder.js'

  let drag = $state(null)
  let recording = $state(false)

  function start(e, item) {
    drag = { item, x: e.clientX, y: e.clientY }
    const move = (ev) => drag && Object.assign(drag, { x: ev.clientX, y: ev.clientY })
    const end = (ev) => {
      const el = ev.type === 'pointerup' && document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-box]')
      if (el) {
        song.boxes[el.dataset.box] = $state.snapshot(drag.item)
        persist()
      }
      drag = null
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', end)
      removeEventListener('pointercancel', end)
    }
    addEventListener('pointermove', move)
    addEventListener('pointerup', end)
    addEventListener('pointercancel', end)
  }

  function add() {
    song.boxes.push(null)
    persist()
  }

  function remove(i) {
    song.boxes.splice(i, 1)
    persist()
  }

  function record() {
    if (recording) stopRecording()
    else {
      startRecording()
      if (player.mode !== 'song') toggleRun('song')
    }
    recording = !recording
  }
</script>

<div class="scroll">
  <div class="boxes">
    {#each song.boxes as b, i}
      <div class="box" data-box={i} class:full={b} class:live={player.box === i}>
        <small>{i + 1}</small>
        <strong>{b ? b.name : 'Glisse un beat ici'}</strong>
        <button aria-label="Supprimer la boîte {i + 1}" onclick={() => remove(i)}>✕</button>
      </div>
    {/each}
    <button class="box" onclick={add}>+ Boîte</button>
  </div>
</div>

<div class="stock">
  {#each [...saves.list, ...presets] as item}
    <button class="btn" onpointerdown={(e) => start(e, item)}>{item.name}</button>
  {/each}
</div>

<label class="row">{beat.bpm} BPM <input type="range" min="60" max="180" bind:value={beat.bpm} /></label>
<div class="row">
  <button class="btn grow on" onclick={() => toggleRun('song')}>{player.mode === 'song' ? 'Arrêter' : 'Lire l’instru'}</button>
  <button class="btn grow" onclick={record}>{recording ? 'Finir l’audio' : 'Enregistrer l’audio'}</button>
</div>

{#if drag}<div class="ghost" style="left:{drag.x}px; top:{drag.y}px">{drag.item.name}</div>{/if}

<style>
  .boxes { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .box { min-height: 90px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; border: 2px dashed var(--trait); border-radius: 8px; background: none; text-align: center; font-size: 13px; }
  .full { border-style: solid; border-color: var(--encre); background: var(--surface); }
  .live { box-shadow: inset 0 -8px var(--accent); }
  .box button { border: 0; background: none; color: var(--gris); }
  .stock { display: flex; gap: 8px; overflow-x: auto; flex-shrink: 0; padding-bottom: 6px; }
  .stock button { flex-shrink: 0; touch-action: pan-x; cursor: grab; padding: 14px; }
  .grow, input { flex: 1; }
  .ghost { position: fixed; transform: translate(-50%, -120%); pointer-events: none; padding: 10px 14px; border-radius: 6px; background: var(--accent); font-weight: 700; z-index: 10; }
</style>
