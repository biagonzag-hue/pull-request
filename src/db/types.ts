import type {
  Equipment,
  MeasureValues,
  MuscleGroup,
  PeriodType,
  SessionExercise,
  Theme,
  WorkoutItem,
} from '../domain/types';

export type Exercise = {
  id: string;
  name: string;
  primaryGroup: MuscleGroup;
  secondaryGroups: MuscleGroup[];
  equipment: Equipment;
  isCustom: boolean;
  videoUrl?: string;
  notes?: string;
  createdAt: string;
};

export type Workout = {
  id: string;
  name: string;
  focusGroups: MuscleGroup[];
  items: WorkoutItem[];
};

export type Rotation = {
  id: string;
  name: string;
  workoutIds: string[];
  nextIndex: number;
};

export type Plan = {
  id: string;
  name: string;
  periodType: PeriodType;
  startDate: string;
  endDate: string;
  rotationId: string;
  presetId: string;
  focusGroups: MuscleGroup[];
};

export type SessionStatus = 'in_progress' | 'saved';

export type Session = {
  id: string;
  date: string;
  startedAt: string;
  finishedAt?: string;
  status: SessionStatus;
  workoutId?: string;
  rotationId?: string;
  name: string;
  notes?: string;
  exercises: SessionExercise[];
};

export type Measure = {
  id: string;
  date: string;
  values: MeasureValues;
  note?: string;
};

export type Settings = {
  id: 'app';
  barKg: number;
  incrementKg: number;
  platesInventory: number[];
  theme: Theme;
  createdAt: string;
};
