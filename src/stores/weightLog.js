import { writable } from 'svelte/store';

const STORAGE_KEY = 'gym-tracker-weights';

function createWeightLogStore() {
  const stored = localStorage.getItem(STORAGE_KEY);
  const initial = stored ? JSON.parse(stored) : {};

  const { subscribe, set, update } = writable(initial);

  return {
    subscribe,

    /**
     * Salva il peso usato per un esercizio in una specifica sessione
     * @param {string} exerciseId - ID univoco dell'esercizio
     * @param {number} week - Numero settimana (1-6)
     * @param {string} date - Data della sessione (YYYY-MM-DD)
     * @param {object} data - Dati della sessione { weight, reps, sets, rirActual, notes }
     */
    logWeight(exerciseId, week, date, data) {
      update(logs => {
        const key = `${exerciseId}_w${week}`;
        if (!logs[key]) {
          logs[key] = [];
        }

        const existingIndex = logs[key].findIndex(entry => entry.date === date);
        const entry = {
          date,
          timestamp: Date.now(),
          ...data
        };

        if (existingIndex >= 0) {
          logs[key][existingIndex] = entry;
        } else {
          logs[key].push(entry);
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
        return logs;
      });
    },

    /**
     * Ottiene l'ultimo peso usato per un esercizio
     * @param {string} exerciseId - ID univoco dell'esercizio
     * @param {number} week - Numero settimana (opzionale, se omesso cerca l'ultimo assoluto)
     * @returns {object|null} - Ultimo log o null
     */
    getLastWeight(exerciseId, week = null) {
      let logs;
      const unsubscribe = subscribe(value => logs = value);
      unsubscribe();

      if (week !== null) {
        const key = `${exerciseId}_w${week}`;
        const entries = logs[key] || [];
        return entries.length > 0 ? entries[entries.length - 1] : null;
      }

      // Cerca l'ultimo peso usato in qualsiasi settimana
      let lastEntry = null;
      let lastTimestamp = 0;

      for (const key of Object.keys(logs)) {
        if (key.startsWith(exerciseId)) {
          const entries = logs[key];
          for (const entry of entries) {
            if (entry.timestamp > lastTimestamp) {
              lastTimestamp = entry.timestamp;
              lastEntry = entry;
            }
          }
        }
      }

      return lastEntry;
    },

    /**
     * Ottiene tutti i log per un esercizio
     * @param {string} exerciseId - ID univoco dell'esercizio
     * @returns {Array} - Array di tutti i log ordinati per data
     */
    getHistory(exerciseId) {
      let logs;
      const unsubscribe = subscribe(value => logs = value);
      unsubscribe();

      const allEntries = [];

      for (const key of Object.keys(logs)) {
        if (key.startsWith(exerciseId)) {
          const weekMatch = key.match(/_w(\d+)$/);
          const week = weekMatch ? parseInt(weekMatch[1]) : null;

          for (const entry of logs[key]) {
            allEntries.push({ ...entry, week });
          }
        }
      }

      return allEntries.sort((a, b) => a.timestamp - b.timestamp);
    },

    /**
     * Cancella un log specifico
     * @param {string} exerciseId - ID univoco dell'esercizio
     * @param {number} week - Numero settimana
     * @param {string} date - Data da cancellare
     */
    deleteLog(exerciseId, week, date) {
      update(logs => {
        const key = `${exerciseId}_w${week}`;
        if (logs[key]) {
          logs[key] = logs[key].filter(entry => entry.date !== date);
          if (logs[key].length === 0) {
            delete logs[key];
          }
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
        return logs;
      });
    },

    /**
     * Esporta tutti i dati
     * @returns {string} - JSON string dei dati
     */
    exportData() {
      let logs;
      const unsubscribe = subscribe(value => logs = value);
      unsubscribe();
      return JSON.stringify(logs, null, 2);
    },

    /**
     * Importa dati
     * @param {string} jsonData - JSON string dei dati
     */
    importData(jsonData) {
      try {
        const data = JSON.parse(jsonData);
        set(data);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return true;
      } catch (e) {
        console.error('Errore import:', e);
        return false;
      }
    },

    /**
     * Reset completo
     */
    reset() {
      set({});
      localStorage.removeItem(STORAGE_KEY);
    }
  };
}

export const weightLog = createWeightLogStore();
