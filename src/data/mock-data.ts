import type { OrderRecord } from "../core/metrics.js";

export const mockOrders: OrderRecord[] = [
  { region: "CA", revenue: 125000, latencyMs: 142, translatedContentCoverage: 98, incidentCount: 1 },
  {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   {   url === "/api/dashboard") {
    const summary = calculateDashboardSummary(mockOrders);
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify(summary));
    return;
  }

  response.writeHead(404, { "content-type": "application/json" });
  response.end(JSON.stringify({ error: "Route not found" }));
});

server.listen(3000, () => {
  console.log("Executive retail platform listening on http://localhost:3000");
});
