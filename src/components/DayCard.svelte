<script>
  import { goToDay, currentWeek } from '../stores/navigation.js';

  export let dayKey;
  export let dayData;

  $: totalSets = dayData.esercizi.reduce((sum, ex) => {
    return sum + (ex.serie_per_settimana[$currentWeek] || 0);
  }, 0);

  $: exerciseCount = dayData.esercizi.length;

  const focusColors = {
    'lower_a': 'var(--color-lower)',
    'upper_a': 'var(--color-upper)',
    'lower_b': 'var(--color-lower)',
    'upper_b': 'var(--color-upper)'
  };

  const focusIcons = {
    'lower_a': '🦵',
    'upper_a': '💪',
    'lower_b': '🍑',
    'upper_b': '🔙'
  };
</script>

<button class="day-card" on:click={() => goToDay(dayKey)}>
  <div class="card-accent" style="background: {focusColors[dayKey]}"></div>

  <div class="card-content">
    <div class="card-header">
      <span class="day-icon">{focusIcons[dayKey]}</span>
      <div class="day-info">
        <h3 class="day-name">{dayData.nome.split(' - ')[0]}</h3>
        <span class="day-focus">{dayData.nome.split(' - ')[1] || ''}</span>
      </div>
    </div>

    <div class="day-meta">
      <span class="day-weekday">{dayData.giorno}</span>
    </div>

    <div class="day-stats">
      <div class="stat">
        <span class="stat-value">{exerciseCount}</span>
        <span class="stat-label">esercizi</span>
      </div>
      <div class="stat">
        <span class="stat-value">{totalSets}</span>
        <span class="stat-label">serie</span>
      </div>
    </div>

    <div class="muscles">
      {#each dayData.muscoli_target as muscle}
        <span class="muscle-tag">{muscle}</span>
      {/each}
    </div>
  </div>

  <div class="card-arrow">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  </div>
</button>

<style>
  .day-card {
    display: flex;
    align-items: stretch;
    width: 100%;
    background: var(--surface-elevated);
    border: none;
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    text-align: left;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .day-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  }

  .day-card:active {
    transform: translateY(0);
  }

  .card-accent {
    width: 6px;
    flex-shrink: 0;
  }

  .card-content {
    flex: 1;
    padding: 16px;
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;
  }

  .day-icon {
    font-size: 28px;
    line-height: 1;
  }

  .day-info {
    flex: 1;
  }

  .day-name {
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0;
  }

  .day-focus {
    font-size: 13px;
    color: var(--text-secondary);
  }

  .day-meta {
    margin-bottom: 12px;
  }

  .day-weekday {
    font-size: 12px;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .day-stats {
    display: flex;
    gap: 24px;
    margin-bottom: 12px;
  }

  .stat {
    display: flex;
    align-items: baseline;
    gap: 4px;
  }

  .stat-value {
    font-size: 20px;
    font-weight: 600;
    color: var(--accent);
  }

  .stat-label {
    font-size: 12px;
    color: var(--text-secondary);
  }

  .muscles {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .muscle-tag {
    font-size: 11px;
    padding: 4px 10px;
    background: var(--surface);
    color: var(--text-secondary);
    border-radius: 20px;
  }

  .card-arrow {
    display: flex;
    align-items: center;
    padding: 0 16px;
    color: var(--text-secondary);
  }

  .card-arrow svg {
    width: 20px;
    height: 20px;
  }
</style>
