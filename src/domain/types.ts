export type MuscleGroup = string;

export type Equipment = 'barbell' | 'dumbbell' | 'machine' | 'cable' | 'bodyweight' | 'other';

export type SetType = 'warmup' | 'normal' | 'drop' | 'failure';

export type TotalLoad = {
  kind: 'total';
  kg: number;
};

export type BarbellLoad = {
  kind: 'barbell';
  barKg: number;
  platesKg: number[];
};

export type Load = TotalLoad | BarbellLoad;

export type RepRange = {
  min: number;
  max: number;
};

export type WorkoutItem = {
  exerciseId: string;
  targetSets: number;
  repRange: RepRange;
  restSec: number;
  alternatives: string[];
  defaultSetType?: SetType;
};

export type SetEntry = {
  id: string;
  type: SetType;
  load: Load;
  reps: number;
  rpe?: number;
  rir?: number;
  done: boolean;
  doneAt?: string;
};

export type SwapScope = 'today' | 'plan';

export type SessionExercise = {
  exerciseId: string;
  slotIndex: number;
  swappedFrom?: string;
  swapScope?: SwapScope;
  sets: SetEntry[];
  notes?: string;
};

export type PeriodType = 'week' | 'month' | 'quarter';

export type MeasureValues = {
  weightKg?: number;
  armCm?: number;
  chestCm?: number;
  waistCm?: number;
  hipCm?: number;
  thighCm?: number;
  calfCm?: number;
};

export type Theme = 'dark' | 'light';
