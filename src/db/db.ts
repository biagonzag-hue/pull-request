import Dexie, { type Table } from 'dexie';
import { createDefaultSettings, DEFAULT_SETTINGS_ID } from './defaults';
import { DATABASE_NAME, STORES_V1 } from './schema';
import type { Exercise, Measure, Plan, Rotation, Session, Settings, Workout } from './types';

export class PullRequestDB extends Dexie {
  declare exercises: Table<Exercise, string>;
  declare workouts: Table<Workout, string>;
  declare rotations: Table<Rotation, string>;
  declare plans: Table<Plan, string>;
  declare sessions: Table<Session, string>;
  declare measures: Table<Measure, string>;
  declare settings: Table<Settings, string>;

  constructor(name: string = DATABASE_NAME) {
    super(name);
    this.version(1).stores(STORES_V1);
    this.version(2)
      .stores(STORES_V1)
      .upgrade(async (transaction) => {
        const settings = transaction.table<Settings, string>('settings');
        const existing = await settings.get(DEFAULT_SETTINGS_ID);
        if (!existing) {
          await settings.add(createDefaultSettings());
        }
      });
    this.on('populate', (transaction) => {
      return transaction.table<Settings, string>('settings').add(createDefaultSettings());
    });
  }
}

export const db = new PullRequestDB();
