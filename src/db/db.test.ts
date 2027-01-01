import Dexie from 'dexie';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { PullRequestDB } from './db';
import { STORES_V1 } from './schema';
import type { Exercise, Settings } from './types';

class LegacyV1Database extends Dexie {
  constructor(name: string) {
    super(name);
    this.version(1).stores(STORES_V1);
  }
}

const exercise: Exercise = {
  id: 'supino-reto',
  name: 'Supino reto',
  primaryGroup: 'peito',
  secondaryGroups: ['triceps', 'ombros'],
  equipment: 'barbell',
  isCustom: false,
  createdAt: '2026-01-01T10:00:00.000Z',
};

const customSettings: Settings = {
  id: 'app',
  barKg: 15,
  incrementKg: 1.25,
  platesInventory: [5, 2.5],
  theme: 'light',
  createdAt: '2026-01-01T00:00:00.000Z',
};

let databaseName = '';
const openedDatabases: PullRequestDB[] = [];
const databaseNames = new Set<string>();

beforeEach(() => {
  databaseName = `pull-request-test-${crypto.randomUUID()}`;
  databaseNames.add(databaseName);
});

afterEach(async () => {
  for (const database of openedDatabases.splice(0)) {
    database.close();
  }
  for (const name of [...databaseNames]) {
    await Dexie.delete(name);
  }
  databaseNames.clear();
});

async function seedLegacyV1(seed: (legacy: LegacyV1Database) => Promise<void>) {
  const legacy = new LegacyV1Database(databaseName);
  await seed(legacy);
  legacy.close();
}

describe('PullRequestDB', () => {
  it('cria todas as tabelas do plano', async () => {
    const database = new PullRequestDB(databaseName);
    openedDatabases.push(database);

    await database.open();

    expect(database.tables.map((table) => table.name).sort()).toEqual([
      'exercises',
      'measures',
      'plans',
      'rotations',
      'sessions',
      'settings',
      'workouts',
    ]);
  });

  it('preserva dados da v1 ao migrar para a v2', async () => {
    await seedLegacyV1(async (legacy) => {
      await legacy.table('exercises').add(exercise);
    });

    const database = new PullRequestDB(databaseName);
    openedDatabases.push(database);

    await database.open();

    await expect(database.exercises.get(exercise.id)).resolves.toEqual(exercise);
  });

  it('cria as configurações padrão na migração para a v2', async () => {
    const database = new PullRequestDB(databaseName);
    openedDatabases.push(database);

    const settings = await database.settings.get('app');

    expect(settings).toMatchObject({
      id: 'app',
      barKg: 20,
      incrementKg: 2.5,
      platesInventory: [],
      theme: 'dark',
    });
    expect(settings?.createdAt).toEqual(expect.any(String));
    expect(Number.isNaN(Date.parse(settings?.createdAt ?? ''))).toBe(false);
  });

  it('cria as configurações padrão ao migrar um banco v1 sem settings', async () => {
    await seedLegacyV1(async (legacy) => {
      await legacy.table('exercises').add(exercise);
    });

    const database = new PullRequestDB(databaseName);
    openedDatabases.push(database);

    await expect(database.settings.get('app')).resolves.toMatchObject({
      id: 'app',
      barKg: 20,
      incrementKg: 2.5,
      platesInventory: [],
      theme: 'dark',
    });
  });

  it('não sobrescreve configurações existentes na v2', async () => {
    await seedLegacyV1(async (legacy) => {
      await legacy.table('settings').put(customSettings);
    });

    const database = new PullRequestDB(databaseName);
    openedDatabases.push(database);

    await expect(database.settings.get('app')).resolves.toEqual(customSettings);
  });
});
