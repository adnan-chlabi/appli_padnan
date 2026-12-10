<script>
  import BeatCard from '../components/BeatCard.svelte'
  import { presets } from '../data/presets.js'
  let { onopen } = $props()
</script>

<div class="scroll list">
  {#each presets as item}<BeatCard {item} {onopen} />{/each}
</div>
