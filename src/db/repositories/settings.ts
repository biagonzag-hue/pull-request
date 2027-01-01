import { db, type PullRequestDB } from '../db';
import { createDefaultSettings, DEFAULT_SETTINGS_ID } from '../defaults';
import type { Settings } from '../types';

export async function getSettings(database: PullRequestDB = db): Promise<Settings> {
  const existing = await database.settings.get(DEFAULT_SETTINGS_ID);
  if (existing) {
    return existing;
  }
  const defaults = createDefaultSettings();
  await database.settings.put(defaults);
  return defaults;
}
