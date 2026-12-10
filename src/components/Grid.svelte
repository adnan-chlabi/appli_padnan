<script>
  import { instruments } from '../data/instruments.js'
  import { beat, toggle, addTrack, removeTrack, setLength } from '../state/beat.svelte.js'
  import { player } from '../state/player.svelte.js'
  import { play } from '../audio/play.js'

  let part = $state(0)
  let parts = $derived(beat.length / 8)
  let shown = $derived(Math.min(part, parts - 1))
  let playing = $derived(player.mode === 'pad' ? player.current : -1)
  let free = $derived(Object.keys(instruments).filter((id) => !beat.tracks.some((t) => t.id === id)))

  function add(id) {
    addTrack(id)
    play(id)
  }
</script>

<div class="row">
  {#each [8, 16, 32] as n}
    <button class="btn" class:on={beat.length === n} onclick={() => setLength(n)}>{n} pas</button>
  {/each}
</div>
{#if parts > 1}
  <div class="row">
    {#each Array(parts) as _, p}
      <button class="btn part" class:on={shown === p} class:live={playing >= p * 8 && playing < p * 8 + 8}
        onclick={() => (part = p)}>{p * 8 + 1}–{p * 8 + 8}</button>
    {/each}
  </div>
{/if}

<section class="scroll">
  {#each beat.tracks as t, i (t.id)}
    <div>
      <div class="track">
        <button class="name" onclick={() => play(t.id, t.vol)}>{instruments[t.id].name}</button>
        {#each t.steps.slice(shown * 8, shown * 8 + 8) as on, k}
          {@const j = shown * 8 + k}
          <button class="s" class:alt={k >= 4} class:on class:now={playing === j}
            aria-label="{instruments[t.id].name} pas {j + 1}" aria-pressed={!!on} onclick={() => toggle(i, j)}></button>
        {/each}
      </div>
      <div class="row vol">
        <input type="range" min="0" max="1.5" step="0.05" bind:value={t.vol} aria-label="Volume {instruments[t.id].name}" />
        <button onclick={() => removeTrack(i)}>Enlever</button>
      </div>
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
  section > * { flex-shrink: 0; }
  .part { flex: 1; padding: 6px; }
  .live { box-shadow: inset 0 -4px var(--accent); }
  .track { display: grid; grid-template-columns: 58px repeat(8, 1fr); gap: 4px; height: 46px; }
  .name { border: 0; background: none; padding: 0; text-align: left; font-size: 12px; font-weight: 700; }
  .s { padding: 0; border-radius: 4px; border: 1px solid var(--trait); background: var(--surface); }
  .s.alt { background: #cfd2ce; }
  .s.on { background: var(--encre); border-color: var(--encre); }
  .s.now { box-shadow: inset 0 -6px var(--accent); }
  .vol { padding-left: 62px; }
  .vol input { flex: 1; }
  .vol button { border: 0; background: none; font-size: 11px; color: var(--gris); }
  h2 { margin: auto 0 4px; font-size: 18px; text-align: center; }
  .choix { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: auto; }
</style>
