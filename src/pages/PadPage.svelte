<script>
  import Grid from '../components/Grid.svelte'
  import Filters from '../components/Filters.svelte'
  import Controls from '../components/Controls.svelte'
  import { beat } from '../state/beat.svelte.js'
</script>

<label class="row">
  <output>{beat.bpm}</output> BPM
  <input type="range" min="60" max="180" bind:value={beat.bpm} />
</label>
<Grid />
<Filters />
<Controls />

<style>
  label { font-size: 13px; color: var(--gris); }
  output { font-size: 34px; font-weight: 800; font-stretch: 70%; color: var(--encre); font-variant-numeric: tabular-nums; min-width: 2.4ch; }
  input { flex: 1; }
</style>
