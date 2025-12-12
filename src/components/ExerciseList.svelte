<script>
  import { dayData, currentWeek, goToExercise, goBack, goToWarmup, mesociclo } from '../stores/navigation.js';
  import { weightLog } from '../stores/weightLog.js';

  function getTypeLabel(tipo) {
    const labels = {
      'compound': 'Compound',
      'compound_secondario': 'Compound',
      'isolamento': 'Isolamento'
    };
    return labels[tipo] || tipo;
  }

  function getTypeClass(tipo) {
    if (tipo === 'compound') return 'type-compound';
    if (tipo === 'compound_secondario') return 'type-compound-secondary';
    return 'type-isolation';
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
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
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
            <span class="warmup-icon">🔥</span>
            <span class="warmup-text">Warmup</span>
          </button>
        {/if}

        <button class="exercise-card" on:click={() => goToExercise(index)}>
          <div class="exercise-main">
            <div class="exercise-header">
              <span class="exercise-number">{index + 1}</span>
              <h3 class="exercise-name">{exercise.nome}</h3>
            </div>

            <div class="exercise-tags">
              <span class="type-tag {getTypeClass(exercise.tipo)}">{getTypeLabel(exercise.tipo)}</span>
              {#each exercise.muscoli.slice(0, 2) as muscle}
                <span class="muscle-tag">{muscle}</span>
              {/each}
            </div>
          </div>

          <div class="exercise-params">
            <div class="param-row">
              <div class="param">
                <span class="param-value">{serie}</span>
                <span class="param-label">serie</span>
              </div>
              <div class="param-separator">×</div>
              <div class="param">
                <span class="param-value">{exercise.ripetizioni}</span>
                <span class="param-label">rep</span>
              </div>
              <div class="param rir">
                <span class="param-label">RIR</span>
                <span class="param-value">{rir}</span>
              </div>
            </div>

            {#if exercise.carico_kg}
              <div class="weight-info">
                <span class="weight-value">{exercise.carico_kg} kg</span>
                <span class="weight-percent">({exercise.carico_percentuale}%)</span>
              </div>
            {:else if lastLog}
              <div class="weight-info last-weight">
                <span class="weight-label">Ultimo:</span>
                <span class="weight-value">{lastLog.weight} kg</span>
              </div>
            {/if}
          </div>

          <div class="exercise-arrow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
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
    padding: 20px;
    background: var(--surface-elevated);
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .back-btn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: none;
    background: var(--surface);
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
    font-size: 20px;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .day-subtitle {
    font-size: 13px;
    color: var(--text-secondary);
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
    top: -8px;
    right: 16px;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 12px;
    background: var(--color-warmup);
    border: none;
    border-radius: 20px;
    cursor: pointer;
    z-index: 1;
    transition: transform 0.2s ease;
  }

  .warmup-btn:hover {
    transform: scale(1.05);
  }

  .warmup-icon {
    font-size: 12px;
  }

  .warmup-text {
    font-size: 11px;
    font-weight: 600;
    color: #000;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .exercise-card {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px;
    background: var(--surface-elevated);
    border: none;
    border-radius: 16px;
    cursor: pointer;
    text-align: left;
    transition: transform 0.2s ease;
  }

  .exercise-card:hover {
    transform: translateX(4px);
  }

  .exercise-main {
    flex: 1;
    min-width: 0;
  }

  .exercise-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
  }

  .exercise-number {
    width: 28px;
    height: 28px;
    background: var(--accent);
    color: var(--text-on-accent);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 600;
    flex-shrink: 0;
  }

  .exercise-name {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0;
  }

  .exercise-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .type-tag {
    font-size: 10px;
    padding: 3px 8px;
    border-radius: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .type-compound {
    background: var(--color-compound);
    color: #000;
  }

  .type-compound-secondary {
    background: var(--color-compound-secondary);
    color: #000;
  }

  .type-isolation {
    background: var(--color-isolation);
    color: #fff;
  }

  .muscle-tag {
    font-size: 10px;
    padding: 3px 8px;
    background: var(--surface);
    color: var(--text-secondary);
    border-radius: 12px;
  }

  .exercise-params {
    text-align: right;
    flex-shrink: 0;
  }

  .param-row {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 4px;
  }

  .param {
    text-align: center;
  }

  .param-value {
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
    display: block;
    line-height: 1;
  }

  .param-label {
    font-size: 10px;
    color: var(--text-secondary);
    text-transform: uppercase;
  }

  .param-separator {
    color: var(--text-secondary);
    font-size: 14px;
  }

  .param.rir {
    background: var(--surface);
    padding: 6px 10px;
    border-radius: 8px;
    margin-left: 8px;
  }

  .param.rir .param-value {
    color: var(--accent);
  }

  .weight-info {
    font-size: 12px;
    color: var(--accent);
  }

  .weight-info.last-weight {
    color: var(--text-secondary);
  }

  .weight-label {
    margin-right: 4px;
  }

  .weight-value {
    font-weight: 600;
  }

  .weight-percent {
    color: var(--text-secondary);
  }

  .exercise-arrow {
    color: var(--text-secondary);
    flex-shrink: 0;
  }

  .exercise-arrow svg {
    width: 20px;
    height: 20px;
  }
</style>
