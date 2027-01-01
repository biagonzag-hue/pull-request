import Dexie from 'dexie';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { PullRequestDB } from '../db';
import type { Settings } from '../types';
import { getSettings } from './settings';

let databaseName = '';
let database: PullRequestDB;

beforeEach(() => {
  databaseName = `pull-request-settings-test-${crypto.randomUUID()}`;
  database = new PullRequestDB(databaseName);
});

afterEach(async () => {
  database.close();
  await Dexie.delete(databaseName);
});

describe('getSettings', () => {
  it('devolve as configurações salvas', async () => {
    const saved: Settings = {
      id: 'app',
      barKg: 15,
      incrementKg: 1.25,
      platesInventory: [25, 10, 5, 2.5, 1.25],
      theme: 'dark',
      createdAt: '2026-01-01T00:00:00.000Z',
    };
    await database.settings.put(saved);

    await expect(getSettings(database)).resolves.toEqual(saved);
  });

  it('recria as configurações padrão quando o registro não existe', async () => {
    await database.open();
    await database.settings.clear();

    const settings = await getSettings(database);

    expect(settings).toMatchObject({
      id: 'app',
      barKg: 20,
      incrementKg: 2.5,
      platesInventory: [],
      theme: 'dark',
    });
    await expect(database.settings.get('app')).resolves.toEqual(settings);
  });
});
