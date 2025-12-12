<script>
  import { goToDay, currentWeek } from '../stores/navigation.js';

  export let dayKey;
  export let dayData;

  $: totalSets = dayData.esercizi.reduce((sum, ex) => {
    return sum + (ex.serie_per_settimana[$currentWeek] || 0);
  }, 0);

  $: exerciseCount = dayData.esercizi.length;

  const dayLabels = {
    'lower_a': 'L',
    'upper_a': 'U',
    'lower_b': 'L',
    'upper_b': 'U'
  };
</script>

<button class="day-card" on:click={() => goToDay(dayKey)}>
  <div class="card-content">
    <div class="card-header">
      <span class="day-badge">{dayLabels[dayKey]}</span>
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  </div>
</button>

<style>
  .day-card {
    display: flex;
    align-items: stretch;
    width: 100%;
    background: var(--background);
    border: 2px solid var(--text-primary);
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    text-align: left;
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

  .day-badge {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--text-primary);
    color: var(--background);
    font-size: 18px;
    font-weight: 700;
    border-radius: 4px;
  }

  .day-info {
    flex: 1;
  }

  .day-name {
    font-size: 18px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0;
  }

  .day-focus {
    font-size: 14px;
    color: var(--text-secondary);
    font-weight: 500;
  }

  .day-meta {
    margin-bottom: 12px;
  }

  .day-weekday {
    font-size: 13px;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: 600;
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
    font-size: 22px;
    font-weight: 700;
    color: var(--text-primary);
  }

  .stat-label {
    font-size: 13px;
    color: var(--text-secondary);
    font-weight: 500;
  }

  .muscles {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .muscle-tag {
    font-size: 12px;
    padding: 4px 10px;
    background: var(--background);
    color: var(--text-primary);
    border: 1px solid var(--text-primary);
    border-radius: 4px;
    font-weight: 500;
  }

  .card-arrow {
    display: flex;
    align-items: center;
    padding: 0 16px;
    color: var(--text-primary);
  }

  .card-arrow svg {
    width: 24px;
    height: 24px;
  }
</style>
