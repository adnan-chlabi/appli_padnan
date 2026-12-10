<script>
  import PadPage from './pages/PadPage.svelte'
  import PresetsPage from './pages/PresetsPage.svelte'
  import SavesPage from './pages/SavesPage.svelte'
  import SongPage from './pages/SongPage.svelte'
  import { load } from './state/beat.svelte.js'

  const tabs = { pad: 'Pad', presets: 'Prefabs', saves: 'Mes beats', song: 'Instru' }
  let page = $state('pad')

  function open(item) {
    load(item)
    page = 'pad'
  }
</script>

<main>
  <header>
    <h1>Beat Pad</h1>
    <nav>
      {#each Object.entries(tabs) as [id, label]}
        <button class:on={page === id} onclick={() => (page = id)}>{label}</button>
      {/each}
    </nav>
  </header>
  {#if page === 'pad'}<PadPage />
  {:else if page === 'presets'}<PresetsPage onopen={open} />
  {:else if page === 'saves'}<SavesPage onopen={open} />
  {:else}<SongPage />{/if}
</main>

<style>
  main {
    height: 100dvh; max-width: 560px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px;
    padding: calc(14px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom));
  }
  header { display: flex; justify-content: space-between; align-items: end; border-bottom: 2px solid var(--encre); }
  h1 { margin: 0 0 6px; font-size: 22px; font-weight: 800; font-stretch: 125%; }
  nav button { background: none; border: 0; border-bottom: 4px solid transparent; padding: 8px 6px; font-size: 13px; font-weight: 600; color: var(--gris); }
  nav button.on { color: var(--encre); border-color: var(--accent); }
</style>
