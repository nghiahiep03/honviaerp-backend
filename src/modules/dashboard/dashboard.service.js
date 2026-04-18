const repository = require("./dashboard.repository");

function sortByCreatedAtDesc(items = []) {
  return [...items].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

async function getSummary() {
  const data = await repository.getDashboardData();

  const latestProductions = sortByCreatedAtDesc(data.productions).slice(0, 5);
  const latestTraces = sortByCreatedAtDesc(data.traces).slice(0, 5);
  const latestRawAreas = sortByCreatedAtDesc(data.rawAreas).slice(0, 5);

  return {
    overview: {
      totalWarehouses: data.warehouses.length,
      totalRawMaterials: data.rawAreas.length,
      totalProductionOrders: data.productions.length,
      totalTraceEvents: data.traces.length,
      totalBoms: data.boms.length,
      totalAccounts: data.accounts.length,
      totalUsers: data.users.length,
    },
    latestProductions,
    latestTraces,
    latestRawAreas,
  };
}

module.exports = {
  getSummary,
};