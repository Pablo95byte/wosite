<script>
  import { currentView } from './stores/navigation.js';
  import Home from './components/Home.svelte';
  import ExerciseList from './components/ExerciseList.svelte';
  import ExerciseDetail from './components/ExerciseDetail.svelte';
</script>

<div class="app">
  {#if $currentView === 'home'}
    <Home />
  {:else if $currentView === 'day'}
    <ExerciseList />
  {:else if $currentView === 'exercise' || $currentView === 'warmup'}
    <ExerciseDetail />
  {/if}
</div>

<style>
  .app {
    min-height: 100vh;
    min-height: 100dvh;
  }
</style>
