import { writable, derived } from 'svelte/store';
import mesocicloData from '../data/mesociclo.json';

const STORAGE_KEY = 'gym-tracker-nav';

function loadNavState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Errore caricamento stato navigazione:', e);
  }
  return { currentWeek: 1 };
}

function saveNavState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Settimana corrente (1-6)
function createWeekStore() {
  const initial = loadNavState().currentWeek;
  const { subscribe, set, update } = writable(initial);

  return {
    subscribe,
    set(value) {
      const clamped = Math.max(1, Math.min(6, value));
      set(clamped);
      saveNavState({ currentWeek: clamped });
    },
    next() {
      update(w => {
        const next = Math.min(6, w + 1);
        saveNavState({ currentWeek: next });
        return next;
      });
    },
    prev() {
      update(w => {
        const prev = Math.max(1, w - 1);
        saveNavState({ currentWeek: prev });
        return prev;
      });
    }
  };
}

export const currentWeek = createWeekStore();

// Vista corrente: 'home' | 'day' | 'exercise' | 'warmup'
export const currentView = writable('home');

// Giorno selezionato: 'lower_a' | 'upper_a' | 'lower_b' | 'upper_b' | null
export const selectedDay = writable(null);

// Esercizio selezionato (indice nell'array)
export const selectedExerciseIndex = writable(null);

// Dati del mesociclo
export const mesociclo = writable(mesocicloData);

// Dati derivati della settimana corrente
export const weekData = derived(
  [currentWeek, mesociclo],
  ([$currentWeek, $mesociclo]) => {
    return $mesociclo.progressione.settimane[$currentWeek - 1];
  }
);

// Dati del giorno selezionato
export const dayData = derived(
  [selectedDay, mesociclo],
  ([$selectedDay, $mesociclo]) => {
    if (!$selectedDay) return null;
    return $mesociclo.giorni[$selectedDay];
  }
);

// Dati dell'esercizio selezionato
export const exerciseData = derived(
  [dayData, selectedExerciseIndex, currentWeek],
  ([$dayData, $selectedExerciseIndex, $currentWeek]) => {
    if (!$dayData || $selectedExerciseIndex === null) return null;

    const exercise = $dayData.esercizi[$selectedExerciseIndex];
    if (!exercise) return null;

    return {
      ...exercise,
      serie: exercise.serie_per_settimana[$currentWeek],
      rir: exercise.rir_per_settimana[$currentWeek]
    };
  }
);

// Funzioni di navigazione
export function goHome() {
  currentView.set('home');
  selectedDay.set(null);
  selectedExerciseIndex.set(null);
}

export function goToDay(dayKey) {
  selectedDay.set(dayKey);
  selectedExerciseIndex.set(null);
  currentView.set('day');
}

export function goToExercise(index) {
  selectedExerciseIndex.set(index);
  currentView.set('exercise');
}

export function goToWarmup(exerciseWarmupKey) {
  currentView.set('warmup');
}

export function goBack() {
  let view;
  const unsubscribe = currentView.subscribe(v => view = v);
  unsubscribe();

  switch (view) {
    case 'exercise':
    case 'warmup':
      currentView.set('day');
      selectedExerciseIndex.set(null);
      break;
    case 'day':
      goHome();
      break;
    default:
      goHome();
  }
}
