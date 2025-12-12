<script>
  import { currentWeek, weekData, mesociclo } from '../stores/navigation.js';

  $: progress = ($currentWeek / $mesociclo.mesociclo.durata_settimane) * 100;
  $: isDeload = $weekData?.deload || false;
</script>

<div class="week-selector" class:deload={isDeload}>
  <div class="week-nav">
    <button
      class="nav-btn"
      on:click={() => currentWeek.prev()}
      disabled={$currentWeek === 1}
      aria-label="Settimana precedente"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    </button>

    <div class="week-info">
      <span class="week-label">Settimana</span>
      <span class="week-number">{$currentWeek}</span>
      <span class="week-total">di {$mesociclo.mesociclo.durata_settimane}</span>
    </div>

    <button
      class="nav-btn"
      on:click={() => currentWeek.next()}
      disabled={$currentWeek === 6}
      aria-label="Settimana successiva"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>
    </button>
  </div>

  <div class="progress-bar">
    <div class="progress-fill" style="width: {progress}%"></div>
  </div>

  <div class="week-focus">
    {#if isDeload}
      <span class="deload-badge">DELOAD</span>
    {/if}
    <span class="focus-text">{$weekData?.focus || ''}</span>
  </div>

  <div class="week-params">
    <div class="param">
      <span class="param-label">RIR Compound</span>
      <span class="param-value">{$weekData?.rir_compound}</span>
    </div>
    <div class="param">
      <span class="param-label">RIR Isolation</span>
      <span class="param-value">{$weekData?.rir_isolation}</span>
    </div>
    <div class="param">
      <span class="param-label">Serie</span>
      <span class="param-value">{$weekData?.serie_compound}</span>
    </div>
  </div>
</div>

<style>
  .week-selector {
    background: var(--surface-elevated);
    border: 2px solid var(--text-primary);
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
  }

  .week-selector.deload {
    border: 3px solid var(--text-primary);
    background: var(--surface-deload);
  }

  .week-nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }

  .nav-btn {
    width: 48px;
    height: 48px;
    border-radius: 8px;
    border: 2px solid var(--text-primary);
    background: var(--background);
    color: var(--text-primary);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .nav-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  .nav-btn svg {
    width: 24px;
    height: 24px;
  }

  .week-info {
    text-align: center;
  }

  .week-label {
    display: block;
    font-size: 12px;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: 600;
  }

  .week-number {
    font-size: 56px;
    font-weight: 900;
    color: var(--text-primary);
    line-height: 1;
  }

  .week-total {
    font-size: 14px;
    color: var(--text-secondary);
    font-weight: 500;
  }

  .progress-bar {
    height: 12px;
    background: var(--surface);
    border: 2px solid var(--text-primary);
    border-radius: 6px;
    overflow: hidden;
    margin-bottom: 16px;
  }

  .progress-fill {
    height: 100%;
    background: var(--text-primary);
  }

  .week-focus {
    text-align: center;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .deload-badge {
    background: var(--text-primary);
    color: var(--background);
    padding: 6px 14px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1px;
  }

  .focus-text {
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 500;
  }

  .week-params {
    display: flex;
    justify-content: space-around;
    gap: 12px;
  }

  .param {
    text-align: center;
    flex: 1;
    padding: 12px 8px;
    background: var(--background);
    border: 2px solid var(--text-primary);
    border-radius: 8px;
  }

  .param-label {
    display: block;
    font-size: 10px;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 4px;
    font-weight: 600;
  }

  .param-value {
    font-size: 22px;
    font-weight: 700;
    color: var(--text-primary);
  }
</style>
