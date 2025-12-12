<script>
  import WeekSelector from './WeekSelector.svelte';
  import DayCard from './DayCard.svelte';
  import { mesociclo } from '../stores/navigation.js';

  const dayOrder = ['lower_a', 'upper_a', 'lower_b', 'upper_b'];
</script>

<div class="home">
  <header class="home-header">
    <h1 class="app-title">{$mesociclo.mesociclo.nome}</h1>
    <span class="app-subtitle">{$mesociclo.mesociclo.split}</span>
  </header>

  <WeekSelector />

  <div class="days-grid">
    {#each dayOrder as dayKey}
      <DayCard {dayKey} dayData={$mesociclo.giorni[dayKey]} />
    {/each}
  </div>

  <footer class="home-footer">
    <div class="massimali">
      <h3 class="footer-title">Massimali</h3>
      <div class="massimali-grid">
        <div class="massimale">
          <span class="massimale-value">{$mesociclo.atleta.massimali.squat.valore}</span>
          <span class="massimale-label">Squat</span>
        </div>
        <div class="massimale">
          <span class="massimale-value">{$mesociclo.atleta.massimali.panca.valore}</span>
          <span class="massimale-label">Panca</span>
        </div>
        <div class="massimale">
          <span class="massimale-value">{$mesociclo.atleta.massimali.stacco.valore}</span>
          <span class="massimale-label">Stacco</span>
        </div>
      </div>
    </div>
  </footer>
</div>

<style>
  .home {
    min-height: 100vh;
    padding: 20px;
    padding-bottom: 100px;
  }

  .home-header {
    text-align: center;
    margin-bottom: 24px;
  }

  .app-title {
    font-size: 24px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0 0 4px 0;
  }

  .app-subtitle {
    font-size: 14px;
    color: var(--text-secondary);
  }

  .days-grid {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .home-footer {
    margin-top: 32px;
  }

  .footer-title {
    font-size: 12px;
    font-weight: 600;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin: 0 0 12px 0;
    text-align: center;
  }

  .massimali-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }

  .massimale {
    background: var(--surface-elevated);
    padding: 16px;
    border-radius: 12px;
    text-align: center;
  }

  .massimale-value {
    display: block;
    font-size: 24px;
    font-weight: 700;
    color: var(--accent);
  }

  .massimale-value::after {
    content: ' kg';
    font-size: 12px;
    font-weight: 400;
    color: var(--text-secondary);
  }

  .massimale-label {
    display: block;
    font-size: 11px;
    color: var(--text-secondary);
    text-transform: uppercase;
    margin-top: 4px;
  }
</style>
