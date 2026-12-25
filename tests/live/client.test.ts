// tests/live/client.test.ts
// Calls data.regionreunion.com: run with `npm run test:live`, not with `npm test`.

import { describe, it, expect, vi } from 'vitest';
import { ReunionClient } from '../../src/client.js';
import { quote } from '../../src/utils/helpers.js';

vi.setConfig({ testTimeout: 30000 });

const client = new ReunionClient();

describe('ReunionClient', () => {
  it('fetches records from a Réunion dataset', async () => {
    const data = await client.getRecords('donnees-synop-essentielles-ommpublic', {
      where: "nom_reg = 'La Réunion'",
      limit: 3,
    });

    expect(data.total_count).toBeGreaterThan(0);
    expect(data.results.length).toBeGreaterThan(0);
    expect(data.results[0]).toHaveProperty('nom');
  });

  it('fetches dataset metadata from the catalog', async () => {
    const meta = await client.getDatasetMetadata('trafic-mja-rn-lareunion');
    expect(meta).toBeDefined();
    expect(meta?.dataset_id).toBe('trafic-mja-rn-lareunion');
    expect(Array.isArray(meta?.fields)).toBe(true);
  });

  it('lists catalog datasets with a where clause', async () => {
    const data = await client.listDatasets({
      where: "search('trafic')",
      limit: 5,
    });
    expect(data.total_count).toBeGreaterThan(0);
    expect(data.results.length).toBeGreaterThan(0);
    expect(data.results[0]).toHaveProperty('dataset_id');
  });

  it('applies WHERE filters', async () => {
    const data = await client.getRecords('trafic-mja-rn-lareunion', {
      where: 'tmja > 10000',
      limit: 5,
    });

    expect(data.results.length).toBeGreaterThan(0);
    data.results.forEach((row: any) => {
      expect(row.tmja).toBeGreaterThan(10000);
    });
  });

  it('groups records to list weather stations', async () => {
    const data = await client.getAggregates('donnees-synop-essentielles-ommpublic', 'nom, numer_sta, max(date) as last_observation', {
      where: "nom_reg = 'La Réunion'",
      groupBy: 'nom, numer_sta',
      orderBy: 'last_observation DESC',
      limit: 50,
    });
    expect(data.results.length).toBeGreaterThan(0);
    expect(data.results[0]).toHaveProperty('last_observation');
  });

  it('accepts apostrophes in a filter', async () => {
    const data = await client.getRecords('communes-millesime-france', { where: `com_name LIKE ${quote("L'Étang-Salé")}`, limit: 1 });
    expect(data.total_count).toBeGreaterThanOrEqual(0);
  });
});
