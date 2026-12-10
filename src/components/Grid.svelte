<script>
  import { instruments } from '../data/instruments.js'
  import { beat, toggle, addTrack, removeTrack } from '../state/beat.svelte.js'
  import { play } from '../audio/play.js'

  let free = $derived(Object.keys(instruments).filter((id) => !beat.tracks.some((t) => t.id === id)))

  function add(id) {
    addTrack(id)
    play(id)
  }
</script>

<section class="scroll">
  {#each beat.tracks as t, i (t.id)}
    <div class="track">
      <div class="lab">
        <button onclick={() => play(t.id)}>{instruments[t.id].name}</button>
        <button aria-label="Enlever {instruments[t.id].name}" onclick={() => removeTrack(i)}>✕</button>
      </div>
      {#each t.steps as on, j}
        <button class="s" class:alt={j >= 4} class:on class:now={beat.current === j}
          aria-label="{instruments[t.id].name} pas {j + 1}" aria-pressed={!!on} onclick={() => toggle(i, j)}></button>
      {/each}
    </div>
  {/each}

  {#if !beat.tracks.length}
    <h2>Choisis ton premier instrument</h2>
    <div class="choix">
      {#each free as id}<button class="btn" onclick={() => add(id)}>{instruments[id].name}</button>{/each}
    </div>
  {:else if free.length}
    <select value="" onchange={(e) => { add(e.target.value); e.target.value = '' }}>
      <option value="" disabled>Ajouter un instrument</option>
      {#each free as id}<option value={id}>{instruments[id].name}</option>{/each}
    </select>
  {/if}
</section>

<style>
  section { display: flex; flex-direction: column; gap: 8px; }
  .track { display: grid; grid-template-columns: 58px repeat(8, 1fr); gap: 4px; flex: 0 0 54px; }
  .lab { display: flex; flex-direction: column; align-items: start; }
  .lab button { flex: 1; border: 0; background: none; padding: 0; font-size: 12px; font-weight: 700; }
  .lab button + button { font-weight: 400; color: var(--gris); }
  .s { padding: 0; border-radius: 4px; border: 1px solid var(--trait); background: var(--surface); }
  .s.alt { background: #cfd2ce; }
  .s.on { background: var(--encre); border-color: var(--encre); }
  .s.now { box-shadow: inset 0 -6px var(--accent); }
  h2 { margin: auto 0 4px; font-size: 18px; text-align: center; }
  .choix { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: auto; }
  .choix button { padding: 18px 4px; }
  select { flex-shrink: 0; }
</style>
