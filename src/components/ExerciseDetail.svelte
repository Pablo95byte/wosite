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
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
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
      <!-- Parametri principali -->
      <section class="params-section">
        <div class="params-grid">
          <div class="param-card">
            <span class="param-value large">{$exerciseData.serie}</span>
            <span class="param-label">Serie</span>
          </div>
          <div class="param-card">
            <span class="param-value large">{$exerciseData.ripetizioni}</span>
            <span class="param-label">Ripetizioni</span>
          </div>
          <div class="param-card accent">
            <span class="param-value large">{$exerciseData.rir}</span>
            <span class="param-label">RIR Target</span>
          </div>
        </div>

        {#if $exerciseData.carico_kg}
          <div class="weight-preset">
            <span class="weight-value">{$exerciseData.carico_kg} kg</span>
            <span class="weight-percent">({$exerciseData.carico_percentuale}% del massimale)</span>
          </div>
        {/if}
      </section>

      <!-- Dettagli esecuzione -->
      <section class="execution-section">
        <h2 class="section-title">Esecuzione</h2>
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
            <span class="note-icon">💡</span>
            <span class="note-text">{$exerciseData.note}</span>
          </div>
        {/if}
      </section>

      <!-- Warmup se presente -->
      {#if warmupData}
        <section class="warmup-section">
          <h2 class="section-title">🔥 Warmup Protocol</h2>
          <div class="warmup-sets">
            {#each warmupData.serie as set}
              <div class="warmup-set">
                <span class="warmup-set-num">Set {set.serie}</span>
                <span class="warmup-set-weight">{set.carico_kg} kg</span>
                <span class="warmup-set-reps">× {set.ripetizioni}</span>
                <span class="warmup-set-rest">{set.recupero_sec}s</span>
              </div>
            {/each}
          </div>
        </section>
      {/if}

      <!-- Log peso -->
      <section class="log-section">
        <h2 class="section-title">Log Allenamento</h2>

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
            <label for="notes">Note (opzionale)</label>
            <textarea
              id="notes"
              bind:value={notes}
              placeholder="Es: Difficoltà a fine serie, buon feeling..."
              rows="2"
            ></textarea>
          </div>

          <button class="save-btn" on:click={handleSave} class:success={showSuccess}>
            {#if showSuccess}
              ✓ Salvato!
            {:else}
              Salva Log
            {/if}
          </button>
        </div>
      </section>

      <!-- Storico -->
      {#if history.length > 0}
        <section class="history-section">
          <button class="history-toggle" on:click={() => showHistory = !showHistory}>
            <span>Storico ({history.length})</span>
            <svg class:rotated={showHistory} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>

          {#if showHistory}
            <div class="history-list">
              {#each history.slice().reverse() as entry}
                <div class="history-item">
                  <div class="history-main">
                    <span class="history-date">{formatDate(entry.date)}</span>
                    <span class="history-week">W{entry.week}</span>
                    <span class="history-weight">{entry.weight} kg</span>
                    {#if entry.reps}
                      <span class="history-reps">× {entry.reps}</span>
                    {/if}
                  </div>
                  {#if entry.rirActual !== null}
                    <span class="history-rir">RIR {entry.rirActual}</span>
                  {/if}
                </div>
              {/each}
            </div>
          {/if}
        </section>
      {/if}

      <!-- Navigazione esercizi -->
      <nav class="exercise-nav">
        <button
          class="nav-btn"
          on:click={goToPrevExercise}
          disabled={$selectedExerciseIndex === 0}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          Precedente
        </button>
        <span class="nav-indicator">
          {$selectedExerciseIndex + 1} / {$dayData?.esercizi.length || 0}
        </span>
        <button
          class="nav-btn"
          on:click={goToNextExercise}
          disabled={$selectedExerciseIndex >= ($dayData?.esercizi.length || 0) - 1}
        >
          Successivo
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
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
  }

  .exercise-title {
    font-size: 22px;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0;
  }

  .exercise-subtitle {
    font-size: 13px;
    color: var(--text-secondary);
  }

  .detail-content {
    padding: 20px;
  }

  section {
    margin-bottom: 24px;
  }

  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--text-secondary);
    text-transform: uppercase;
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
    background: var(--surface-elevated);
    padding: 16px;
    border-radius: 12px;
    text-align: center;
  }

  .param-card.accent {
    background: var(--accent);
  }

  .param-card.accent .param-value,
  .param-card.accent .param-label {
    color: var(--text-on-accent);
  }

  .param-value.large {
    font-size: 28px;
    font-weight: 700;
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
  }

  .weight-preset {
    background: var(--surface-elevated);
    padding: 12px 16px;
    border-radius: 12px;
    text-align: center;
  }

  .weight-preset .weight-value {
    font-size: 24px;
    font-weight: 700;
    color: var(--accent);
  }

  .weight-preset .weight-percent {
    font-size: 13px;
    color: var(--text-secondary);
    margin-left: 8px;
  }

  .execution-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-bottom: 12px;
  }

  .execution-item {
    background: var(--surface-elevated);
    padding: 12px 16px;
    border-radius: 12px;
  }

  .execution-label {
    display: block;
    font-size: 11px;
    color: var(--text-secondary);
    text-transform: uppercase;
    margin-bottom: 4px;
  }

  .execution-value {
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
  }

  .note-box {
    background: var(--surface-elevated);
    padding: 12px 16px;
    border-radius: 12px;
    display: flex;
    gap: 10px;
    align-items: flex-start;
  }

  .note-icon {
    font-size: 16px;
    flex-shrink: 0;
  }

  .note-text {
    font-size: 14px;
    color: var(--text-secondary);
    line-height: 1.4;
  }

  .warmup-section {
    background: var(--surface-elevated);
    padding: 16px;
    border-radius: 16px;
    border: 1px solid var(--color-warmup);
  }

  .warmup-section .section-title {
    color: var(--color-warmup);
    margin-bottom: 16px;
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
    border-radius: 8px;
  }

  .warmup-set-num {
    font-size: 12px;
    color: var(--text-secondary);
    min-width: 40px;
  }

  .warmup-set-weight {
    font-weight: 600;
    color: var(--text-primary);
    min-width: 60px;
  }

  .warmup-set-reps {
    color: var(--text-secondary);
    flex: 1;
  }

  .warmup-set-rest {
    font-size: 12px;
    color: var(--text-secondary);
    background: var(--surface-elevated);
    padding: 4px 8px;
    border-radius: 12px;
  }

  .log-section {
    background: var(--surface-elevated);
    padding: 20px;
    border-radius: 16px;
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
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .input-group input,
  .input-group textarea {
    background: var(--surface);
    border: 2px solid transparent;
    border-radius: 12px;
    padding: 14px 16px;
    font-size: 18px;
    color: var(--text-primary);
    font-family: inherit;
    transition: border-color 0.2s ease;
  }

  .input-group input:focus,
  .input-group textarea:focus {
    outline: none;
    border-color: var(--accent);
  }

  .input-group textarea {
    font-size: 14px;
    resize: none;
  }

  .input-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .input-group.small input {
    font-size: 16px;
    padding: 12px 14px;
  }

  .save-btn {
    background: var(--accent);
    color: var(--text-on-accent);
    border: none;
    border-radius: 12px;
    padding: 16px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .save-btn:hover {
    opacity: 0.9;
  }

  .save-btn.success {
    background: var(--color-success);
  }

  .history-section {
    background: var(--surface-elevated);
    border-radius: 16px;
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
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
  }

  .history-toggle svg {
    width: 20px;
    height: 20px;
    transition: transform 0.2s ease;
  }

  .history-toggle svg.rotated {
    transform: rotate(180deg);
  }

  .history-list {
    padding: 0 16px 16px;
  }

  .history-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 12px;
    background: var(--surface);
    border-radius: 8px;
    margin-bottom: 6px;
  }

  .history-main {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .history-date {
    font-size: 13px;
    color: var(--text-secondary);
    min-width: 50px;
  }

  .history-week {
    font-size: 11px;
    background: var(--accent);
    color: var(--text-on-accent);
    padding: 2px 6px;
    border-radius: 8px;
  }

  .history-weight {
    font-weight: 600;
    color: var(--text-primary);
  }

  .history-reps {
    color: var(--text-secondary);
    font-size: 13px;
  }

  .history-rir {
    font-size: 12px;
    background: var(--surface-elevated);
    padding: 4px 8px;
    border-radius: 8px;
    color: var(--text-secondary);
  }

  .exercise-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    background: var(--surface-elevated);
    border-radius: 16px;
    margin-top: 24px;
  }

  .exercise-nav .nav-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    background: none;
    border: none;
    color: var(--accent);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    padding: 8px;
  }

  .exercise-nav .nav-btn:disabled {
    color: var(--text-secondary);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .exercise-nav .nav-btn svg {
    width: 18px;
    height: 18px;
  }

  .nav-indicator {
    font-size: 13px;
    color: var(--text-secondary);
  }
</style>
