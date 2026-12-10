<script module>
  let filter = $state({ type: 'allpass', amount: 0.5, q: 1 })
</script>

<script>
  import { setFilter } from '../audio/context.js'

  const types = { allpass: 'Normal', lowpass: 'Étouffé', highpass: 'Aigu', bandpass: 'Radio' }

  function update(changes) {
    Object.assign(filter, changes)
    setFilter(filter)
  }
</script>

<div class="row">
  {#each Object.entries(types) as [type, label]}
    <button class="btn" class:on={filter.type === type} onclick={() => update({ type })}>{label}</button>
  {/each}
</div>
{#if filter.type !== 'allpass'}
  <label class="row">Coupure
    <input type="range" min="0" max="1" step="0.01" value={filter.amount} oninput={(e) => update({ amount: +e.target.value })} />
  </label>
  <label class="row">Résonance
    <input type="range" min="0.5" max="15" step="0.5" value={filter.q} oninput={(e) => update({ q: +e.target.value })} />
  </label>
{/if}

<style>
  .btn { flex: 1; }
  label { font-size: 13px; color: var(--gris); }
  input { flex: 1; }
</style>
