import test from 'node:test';
import assert from 'node:assert/strict';

function calculateDashboardSummary(records) {
  if (records.length === 0) {
    return {
      totalRevenue: 0,
      averageLatencyMs: 0,
      translationCoverage: 0,
      incidentRate: 0,
      strongestRegion: 'n/a'
    };
  }

  const totals = records.reduce(
    (accumulator, record) => {
      accumulator.totalRevenue += record.revenue;
      accumulator.totalLatency += record.latencyMs;
      accumulator.totalCoverage += record.translatedContentCoverage;
      accumulator.totalIncidents += record.incidentCount;
      accumulator.regionRevenue[record.region] =
        (accumulator.regionRevenue[record.region] ?? 0) + record.revenue;
      return accumulator;
    },
    {
      totalRevenue: 0,
      totalLatency: 0,
      totalCoverage: 0,
      totalIncidents: 0,
      regionRevenue: {}
    }
  );

  return {
    totalRevenue: Math.round(totals.totalRevenue * 100) / 100,
    averageLatencyMs: Math.round((totals.totalLatency / records.length) * 100) / 100,
    translationCoverage: Math.round((totals.totalCoverage / records.length) * 100) / 100,
    incidentRate: Math.round((totals.totalIncidents / records.length) * 100) / 100,
    strongestRegion: Object.entries(totals.regionRevenue).sort((left, right) => right[1] - left[1])[0][0]
  };
}

test('calculateDashboardSummary returns strongest region and rounded averages', () => {
  const result = calculateDashboardSummary([
    { region: 'CA', revenue: 10, latencyMs: 100, translatedContentCoverage: 95, incidentCount: 1 },
    { region: 'US', revenue: 30, latencyMs: 200, translatedContentCoverage: 90, incidentCount: 0 }
  ]);

  assert.equal(result.totalRevenue, 40);
  assert.equal(result.averageLatencyMs, 150);
  assert.equal(result.translationCoverage, 92.5);
  assert.equal(result.strongestRegion, 'US');
});
