<script>
  import BeatCard from '../components/BeatCard.svelte'
  import { saves, remove } from '../state/saves.svelte.js'
  let { onopen } = $props()

  const ondelete = (item) => confirm(`Supprimer « ${item.name} » ?`) && remove(item.id)
</script>

<div class="scroll list">
  {#each saves.list as item (item.id)}
    <BeatCard {item} {onopen} {ondelete} />
  {:else}
    <p>Aucun beat pour l’instant. Compose sur le pad puis touche « Sauvegarder ».</p>
  {/each}
</div>
