<script>
  import { dayData, currentWeek, goToExercise, goBack, goToWarmup, mesociclo } from '../stores/navigation.js';
  import { weightLog } from '../stores/weightLog.js';

  function getTypeLabel(tipo) {
    const labels = {
      'compound': 'C',
      'compound_secondario': 'C2',
      'isolamento': 'ISO'
    };
    return labels[tipo] || tipo;
  }

  function hasWarmup(exercise) {
    return exercise.warmup_key && $mesociclo.warmup[exercise.warmup_key];
  }

  function getLastWeight(exerciseId) {
    return weightLog.getLastWeight(exerciseId);
  }
</script>

<div class="exercise-list">
  <header class="list-header">
    <button class="back-btn" on:click={goBack} aria-label="Torna indietro">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    </button>
    <div class="header-info">
      <h1 class="day-title">{$dayData?.nome || ''}</h1>
      <span class="day-subtitle">{$dayData?.giorno || ''} - Settimana {$currentWeek}</span>
    </div>
  </header>

  <div class="exercises">
    {#each $dayData?.esercizi || [] as exercise, index}
      {@const serie = exercise.serie_per_settimana[$currentWeek]}
      {@const rir = exercise.rir_per_settimana[$currentWeek]}
      {@const lastLog = getLastWeight(exercise.id)}

      <div class="exercise-item">
        {#if hasWarmup(exercise)}
          <button
            class="warmup-btn"
            on:click={() => goToWarmup(exercise.warmup_key)}
            aria-label="Vedi warmup"
          >
            WARMUP
          </button>
        {/if}

        <button class="exercise-card" on:click={() => goToExercise(index)}>
          <div class="exercise-main">
            <div class="exercise-header">
              <span class="exercise-number">{index + 1}</span>
              <h3 class="exercise-name">{exercise.nome}</h3>
              <span class="type-tag">{getTypeLabel(exercise.tipo)}</span>
            </div>
          </div>

          <div class="exercise-params">
            <div class="param-row">
              <span class="param-value">{serie}×{exercise.ripetizioni}</span>
              <span class="rir-badge">RIR {rir}</span>
            </div>

            {#if exercise.carico_kg}
              <div class="weight-info">
                {exercise.carico_kg} kg
              </div>
            {:else if lastLog}
              <div class="weight-info">
                {lastLog.weight} kg
              </div>
            {/if}
          </div>

          <div class="exercise-arrow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </div>
        </button>
      </div>
    {/each}
  </div>
</div>

<style>
  .exercise-list {
    min-height: 100vh;
    padding-bottom: 100px;
  }

  .list-header {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 16px 20px;
    background: var(--background);
    border-bottom: 2px solid var(--text-primary);
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .back-btn {
    width: 44px;
    height: 44px;
    border-radius: 8px;
    border: 2px solid var(--text-primary);
    background: var(--background);
    color: var(--text-primary);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .back-btn svg {
    width: 24px;
    height: 24px;
  }

  .header-info {
    flex: 1;
    min-width: 0;
  }

  .day-title {
    font-size: 18px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0;
  }

  .day-subtitle {
    font-size: 14px;
    color: var(--text-secondary);
    font-weight: 500;
  }

  .exercises {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .exercise-item {
    position: relative;
  }

  .warmup-btn {
    position: absolute;
    top: -6px;
    right: 12px;
    padding: 4px 10px;
    background: var(--text-primary);
    color: var(--background);
    border: none;
    border-radius: 4px;
    cursor: pointer;
    z-index: 1;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.5px;
  }

  .exercise-card {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px;
    background: var(--background);
    border: 2px solid var(--text-primary);
    border-radius: 8px;
    cursor: pointer;
    text-align: left;
  }

  .exercise-main {
    flex: 1;
    min-width: 0;
  }

  .exercise-header {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .exercise-number {
    width: 28px;
    height: 28px;
    background: var(--text-primary);
    color: var(--background);
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 700;
    flex-shrink: 0;
  }

  .exercise-name {
    font-size: 16px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0;
    flex: 1;
  }

  .type-tag {
    font-size: 11px;
    padding: 2px 8px;
    border: 1px solid var(--text-primary);
    border-radius: 4px;
    font-weight: 700;
  }

  .exercise-params {
    text-align: right;
    flex-shrink: 0;
  }

  .param-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  }

  .param-value {
    font-size: 16px;
    font-weight: 700;
    color: var(--text-primary);
  }

  .rir-badge {
    font-size: 12px;
    font-weight: 700;
    padding: 2px 8px;
    background: var(--text-primary);
    color: var(--background);
    border-radius: 4px;
  }

  .weight-info {
    font-size: 14px;
    font-weight: 600;
    color: var(--text-secondary);
  }

  .exercise-arrow {
    color: var(--text-primary);
    flex-shrink: 0;
  }

  .exercise-arrow svg {
    width: 20px;
    height: 20px;
  }
</style>
