import Storage from 'expo-sqlite/kv-store';
import { useSyncExternalStore } from 'react';

/** Lesson id → number of steps finished. */
type Progress = Record<string, number>;

const KEY = 'progress';
const listeners = new Set<() => void>();
let progress = load();

function load(): Progress {
  try {
    const saved: unknown = JSON.parse(Storage.getItemSync(KEY) ?? '{}');
    if (typeof saved !== 'object' || saved === null) return {};
    return Object.fromEntries(
      Object.entries(saved).filter(([, steps]) => Number.isInteger(steps) && steps >= 0),
    );
  } catch (error) {
    console.warn('Could not read saved progress', error);
    return {};
  }
}

export function finishStep(lessonId: string, stepIndex: number) {
  // Going back over a finished lesson never lowers progress.
  if ((progress[lessonId] ?? 0) > stepIndex) return;
  progress = { ...progress, [lessonId]: stepIndex + 1 };
  listeners.forEach((listener) => listener());
  try {
    Storage.setItemSync(KEY, JSON.stringify(progress));
  } catch (error) {
    console.warn('Could not save progress', error);
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, () => progress);
}
