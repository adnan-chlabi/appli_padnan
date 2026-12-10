<script>
  import { instruments } from '../data/instruments.js'
  let { item, onopen, ondelete } = $props()
</script>

<article>
  <div class="row">
    <strong>{item.name}</strong><span>{item.tracks[0]?.steps.length ?? 8} pas, {item.bpm} BPM</span>
  </div>
  {#each item.tracks as t}
    <div class="mini">
      <small>{instruments[t.id].name}</small>
      {#each t.steps.slice(0, 8) as on}<i class:on></i>{/each}
    </div>
  {/each}
  <div class="row">
    <button class="btn on" onclick={() => onopen(item)}>Ouvrir sur le pad</button>
    {#if ondelete}<button class="btn" onclick={() => ondelete(item)}>Supprimer</button>{/if}
  </div>
</article>

<style>
  article { display: flex; flex-direction: column; gap: 6px; padding: 14px; background: var(--surface); border-radius: 8px; }
  strong { flex: 1; }
  span, small { color: var(--gris); font-size: 12px; }
  .mini { display: grid; grid-template-columns: 56px repeat(8, 1fr); gap: 4px; align-items: center; }
  i { height: 10px; border-radius: 3px; background: var(--trait); }
  i.on { background: var(--encre); }
</style>
