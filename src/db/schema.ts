export const DATABASE_NAME = 'pull-request';

export const SCHEMA_VERSION = 2;

export const STORES_V1: Record<string, string> = {
  exercises: 'id, name, primaryGroup, equipment, createdAt',
  workouts: 'id, name',
  rotations: 'id, name',
  plans: 'id, name, periodType, startDate, endDate, rotationId',
  sessions: 'id, date, status, workoutId, rotationId, startedAt',
  measures: 'id, date',
  settings: 'id',
};
