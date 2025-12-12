<script>
  import { exerciseData, currentWeek, goBack, dayData, selectedExerciseIndex, mesociclo } from '../stores/navigation.js';
  import { weightLog } from '../stores/weightLog.js';

  let weight = '';
  let reps = '';
  let rirActual = '';
  let notes = '';
  let showHistory = false;
  let showSuccess = false;

  $: today = new Date().toISOString().split('T')[0];
  $: exerciseId = $exerciseData?.id;
  $: lastLog = exerciseId ? weightLog.getLastWeight(exerciseId) : null;
  $: history = exerciseId ? weightLog.getHistory(exerciseId) : [];

  $: if ($exerciseData?.carico_kg && !weight) {
    weight = $exerciseData.carico_kg.toString();
  } else if (lastLog && !weight) {
    weight = lastLog.weight?.toString() || '';
  }

  $: warmupData = $exerciseData?.warmup_key ? $mesociclo.warmup[$exerciseData.warmup_key] : null;

  function handleSave() {
    if (!weight || !exerciseId) return;

    weightLog.logWeight(exerciseId, $currentWeek, today, {
      weight: parseFloat(weight),
      reps: reps || $exerciseData.ripetizioni,
      sets: $exerciseData.serie,
      rirActual: rirActual ? parseInt(rirActual) : null,
      notes: notes || null
    });

    showSuccess = true;
    setTimeout(() => {
      showSuccess = false;
    }, 2000);
  }

  function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('it-IT', {
      day: 'numeric',
      month: 'short'
    });
  }

  function goToNextExercise() {
    const exercises = $dayData?.esercizi || [];
    const currentIndex = $selectedExerciseIndex;
    if (currentIndex < exercises.length - 1) {
      selectedExerciseIndex.set(currentIndex + 1);
      resetForm();
    }
  }

  function goToPrevExercise() {
    const currentIndex = $selectedExerciseIndex;
    if (currentIndex > 0) {
      selectedExerciseIndex.set(currentIndex - 1);
      resetForm();
    }
  }

  function resetForm() {
    weight = '';
    reps = '';
    rirActual = '';
    notes = '';
  }

  $: if (exerciseId) {
    resetForm();
    if ($exerciseData?.carico_kg) {
      weight = $exerciseData.carico_kg.toString();
    } else {
      const last = weightLog.getLastWeight(exerciseId);
      if (last) {
        weight = last.weight?.toString() || '';
      }
    }
  }
</script>

<div class="exercise-detail">
  <header class="detail-header">
    <button class="back-btn" on:click={goBack} aria-label="Torna indietro">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    </button>
    <div class="header-info">
      <h1 class="exercise-title">{$exerciseData?.nome || ''}</h1>
      <span class="exercise-subtitle">Settimana {$currentWeek}</span>
    </div>
  </header>

  {#if $exerciseData}
    <div class="detail-content">
      <section class="params-section">
        <div class="params-grid">
          <div class="param-card">
            <span class="param-value large">{$exerciseData.serie}</span>
            <span class="param-label">Serie</span>
          </div>
          <div class="param-card">
            <span class="param-value large">{$exerciseData.ripetizioni}</span>
            <span class="param-label">Rep</span>
          </div>
          <div class="param-card accent">
            <span class="param-value large">{$exerciseData.rir}</span>
            <span class="param-label">RIR</span>
          </div>
        </div>

        {#if $exerciseData.carico_kg}
          <div class="weight-preset">
            <span class="weight-value">{$exerciseData.carico_kg} kg</span>
            <span class="weight-percent">({$exerciseData.carico_percentuale}%)</span>
          </div>
        {/if}
      </section>

      <section class="execution-section">
        <h2 class="section-title">ESECUZIONE</h2>
        <div class="execution-grid">
          <div class="execution-item">
            <span class="execution-label">Tempo</span>
            <span class="execution-value">{$exerciseData.tempo}</span>
          </div>
          <div class="execution-item">
            <span class="execution-label">Recupero</span>
            <span class="execution-value">{$exerciseData.recupero_sec}s</span>
          </div>
        </div>
        {#if $exerciseData.note}
          <div class="note-box">
            <span class="note-text">{$exerciseData.note}</span>
          </div>
        {/if}
      </section>

      {#if warmupData}
        <section class="warmup-section">
          <h2 class="section-title">WARMUP</h2>
          <div class="warmup-sets">
            {#each warmupData.serie as set}
              <div class="warmup-set">
                <span class="warmup-set-num">{set.serie}</span>
                <span class="warmup-set-weight">{set.carico_kg} kg</span>
                <span class="warmup-set-reps">x {set.ripetizioni}</span>
                <span class="warmup-set-rest">{set.recupero_sec}s</span>
              </div>
            {/each}
          </div>
        </section>
      {/if}

      <section class="log-section">
        <h2 class="section-title">LOG</h2>

        <div class="log-form">
          <div class="input-group">
            <label for="weight">Peso (kg)</label>
            <input
              type="number"
              id="weight"
              bind:value={weight}
              placeholder="0"
              step="0.5"
              inputmode="decimal"
            />
          </div>

          <div class="input-row">
            <div class="input-group small">
              <label for="reps">Rep fatte</label>
              <input
                type="text"
                id="reps"
                bind:value={reps}
                placeholder={$exerciseData.ripetizioni}
              />
            </div>
            <div class="input-group small">
              <label for="rir">RIR reale</label>
              <input
                type="number"
                id="rir"
                bind:value={rirActual}
                placeholder={$exerciseData.rir}
                min="0"
                max="10"
              />
            </div>
          </div>

          <div class="input-group">
            <label for="notes">Note</label>
            <textarea
              id="notes"
              bind:value={notes}
              placeholder="Note..."
              rows="2"
            ></textarea>
          </div>

          <button class="save-btn" on:click={handleSave} class:success={showSuccess}>
            {#if showSuccess}
              SALVATO
            {:else}
              SALVA
            {/if}
          </button>
        </div>
      </section>

      {#if history.length > 0}
        <section class="history-section">
          <button class="history-toggle" on:click={() => showHistory = !showHistory}>
            <span>STORICO ({history.length})</span>
            <svg class:rotated={showHistory} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>

          {#if showHistory}
            <div class="history-list">
              {#each history.slice().reverse() as entry}
                <div class="history-item">
                  <span class="history-date">{formatDate(entry.date)}</span>
                  <span class="history-week">W{entry.week}</span>
                  <span class="history-weight">{entry.weight} kg</span>
                  {#if entry.rirActual !== null}
                    <span class="history-rir">RIR {entry.rirActual}</span>
                  {/if}
                </div>
              {/each}
            </div>
          {/if}
        </section>
      {/if}

      <nav class="exercise-nav">
        <button
          class="nav-btn"
          on:click={goToPrevExercise}
          disabled={$selectedExerciseIndex === 0}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          PREC
        </button>
        <span class="nav-indicator">
          {$selectedExerciseIndex + 1} / {$dayData?.esercizi.length || 0}
        </span>
        <button
          class="nav-btn"
          on:click={goToNextExercise}
          disabled={$selectedExerciseIndex >= ($dayData?.esercizi.length || 0) - 1}
        >
          SUCC
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </nav>
    </div>
  {/if}
</div>

<style>
  .exercise-detail {
    min-height: 100vh;
    padding-bottom: 100px;
  }

  .detail-header {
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
  }

  .exercise-title {
    font-size: 20px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0;
  }

  .exercise-subtitle {
    font-size: 14px;
    color: var(--text-secondary);
    font-weight: 500;
  }

  .detail-content {
    padding: 20px;
  }

  section {
    margin-bottom: 24px;
  }

  .section-title {
    font-size: 12px;
    font-weight: 700;
    color: var(--text-primary);
    letter-spacing: 1px;
    margin: 0 0 12px 0;
  }

  .params-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 16px;
  }

  .param-card {
    background: var(--background);
    border: 2px solid var(--text-primary);
    padding: 16px;
    border-radius: 8px;
    text-align: center;
  }

  .param-card.accent {
    background: var(--text-primary);
  }

  .param-card.accent .param-value,
  .param-card.accent .param-label {
    color: var(--background);
  }

  .param-value.large {
    font-size: 32px;
    font-weight: 900;
    color: var(--text-primary);
    display: block;
    line-height: 1;
  }

  .param-label {
    font-size: 11px;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-top: 4px;
    display: block;
    font-weight: 600;
  }

  .weight-preset {
    background: var(--background);
    border: 2px solid var(--text-primary);
    padding: 12px 16px;
    border-radius: 8px;
    text-align: center;
  }

  .weight-preset .weight-value {
    font-size: 28px;
    font-weight: 900;
    color: var(--text-primary);
  }

  .weight-preset .weight-percent {
    font-size: 14px;
    color: var(--text-secondary);
    margin-left: 8px;
    font-weight: 500;
  }

  .execution-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-bottom: 12px;
  }

  .execution-item {
    background: var(--background);
    border: 2px solid var(--text-primary);
    padding: 12px 16px;
    border-radius: 8px;
  }

  .execution-label {
    display: block;
    font-size: 11px;
    color: var(--text-secondary);
    text-transform: uppercase;
    margin-bottom: 4px;
    font-weight: 600;
  }

  .execution-value {
    font-size: 20px;
    font-weight: 700;
    color: var(--text-primary);
  }

  .note-box {
    background: var(--surface);
    border: 1px solid var(--text-secondary);
    padding: 12px 16px;
    border-radius: 8px;
  }

  .note-text {
    font-size: 14px;
    color: var(--text-primary);
    line-height: 1.4;
  }

  .warmup-section {
    background: var(--background);
    padding: 16px;
    border-radius: 8px;
    border: 2px solid var(--text-primary);
  }

  .warmup-sets {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .warmup-set {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    background: var(--surface);
    border: 1px solid var(--text-secondary);
    border-radius: 4px;
  }

  .warmup-set-num {
    font-size: 14px;
    font-weight: 700;
    color: var(--text-primary);
    width: 24px;
    height: 24px;
    background: var(--text-primary);
    color: var(--background);
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .warmup-set-weight {
    font-weight: 700;
    color: var(--text-primary);
    min-width: 70px;
  }

  .warmup-set-reps {
    color: var(--text-secondary);
    flex: 1;
    font-weight: 500;
  }

  .warmup-set-rest {
    font-size: 12px;
    color: var(--text-secondary);
    font-weight: 500;
  }

  .log-section {
    background: var(--background);
    padding: 20px;
    border-radius: 8px;
    border: 2px solid var(--text-primary);
  }

  .log-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .input-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .input-group label {
    font-size: 12px;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-weight: 700;
  }

  .input-group input,
  .input-group textarea {
    background: var(--background);
    border: 2px solid var(--text-primary);
    border-radius: 8px;
    padding: 14px 16px;
    font-size: 20px;
    color: var(--text-primary);
    font-family: inherit;
    font-weight: 600;
  }

  .input-group input:focus,
  .input-group textarea:focus {
    outline: none;
    border-width: 3px;
  }

  .input-group textarea {
    font-size: 14px;
    resize: none;
    font-weight: 500;
  }

  .input-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .input-group.small input {
    font-size: 18px;
    padding: 12px 14px;
  }

  .save-btn {
    background: var(--text-primary);
    color: var(--background);
    border: none;
    border-radius: 8px;
    padding: 16px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    letter-spacing: 1px;
  }

  .save-btn.success {
    background: var(--text-secondary);
  }

  .history-section {
    background: var(--background);
    border-radius: 8px;
    border: 2px solid var(--text-primary);
    overflow: hidden;
  }

  .history-toggle {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    background: none;
    border: none;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    letter-spacing: 1px;
  }

  .history-toggle svg {
    width: 20px;
    height: 20px;
  }

  .history-toggle svg.rotated {
    transform: rotate(180deg);
  }

  .history-list {
    padding: 0 16px 16px;
  }

  .history-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    background: var(--surface);
    border: 1px solid var(--text-secondary);
    border-radius: 4px;
    margin-bottom: 6px;
  }

  .history-date {
    font-size: 13px;
    color: var(--text-secondary);
    min-width: 50px;
    font-weight: 500;
  }

  .history-week {
    font-size: 11px;
    background: var(--text-primary);
    color: var(--background);
    padding: 2px 6px;
    border-radius: 4px;
    font-weight: 700;
  }

  .history-weight {
    font-weight: 700;
    color: var(--text-primary);
    flex: 1;
  }

  .history-rir {
    font-size: 12px;
    color: var(--text-secondary);
    font-weight: 600;
  }

  .exercise-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    background: var(--background);
    border: 2px solid var(--text-primary);
    border-radius: 8px;
    margin-top: 24px;
  }

  .exercise-nav .nav-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    background: none;
    border: 2px solid var(--text-primary);
    border-radius: 8px;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    padding: 10px 14px;
    letter-spacing: 0.5px;
  }

  .exercise-nav .nav-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  .exercise-nav .nav-btn svg {
    width: 18px;
    height: 18px;
  }

  .nav-indicator {
    font-size: 14px;
    color: var(--text-primary);
    font-weight: 700;
  }
</style>
