export type OrderRecord = {
  region: string;
  revenue: number;
  latencyMs: number;
  translatedContentCoverage: number;
  incidentCount: number;
};

export type DashboardSummary = {
  totalRevenue: number;
  averageLatencyMs: number;
  translationCoverage: number;
  incidentRate: number;
  strongestRegion: string;
};

export function calculateDashboardSummary(records: OrderRecord[]): DashboardSummary {
  if (records.length === 0) {
    return {
      totalRevenue: 0,
      averageLatenc{
  "name": "executive-retail-platform",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scriptotal  "version": "1.0.0",
  "private": tr r  "private": true,
 cu  "type": "modulenu  "scripts": {
   e;    "build": la    "dev": "tsx src/server.ts",
   s;    "start": "node dist/serverge    "test": "node --test tests/metge  },
  "devDependencies": {
    "tsx": "^4.19.nc  "nt    "tsx": "^4.19.2",to    "typescript": "^rd  }
}
