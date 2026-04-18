const userRoutes = require("../modules/user/user.routes");
const authRoutes = require("../modules/auth/auth.routes");
const accountRoutes = require("../modules/account/account.routes");
const dashboardRoutes = require("../modules/dashboard/dashboard.routes");
const filesRoutes = require("../modules/files/files.routes");

const farmRoutes = require("../modules/farm/farm.routes");
const rawLotRoutes = require("../modules/raw-lot/raw-lot.routes");
const rawAreaRoutes = require("../modules/raw-area/raw-area.routes");
const warehouseRoutes = require("../modules/warehouse/warehouse.routes");
const inventoryRoutes = require("../modules/inventory/inventory.routes");
const inventoryTransactionRoutes = require("../modules/inventory-transaction/inventory-transaction.routes");
const productionRoutes = require("../modules/production/production.routes");
const lotLinkRoutes = require("../modules/lot-link/lot-link.routes");
const traceEventRoutes = require("../modules/trace-event/trace-event.routes");
const traceRoutes = require("../modules/trace/trace.routes");

const warehouseManagerRoutes = require("../modules/warehouse-manager/warehouse-manager.routes");
const bomRoutes = require("../modules/bom/bom.routes");

async function appRouter(req, res) {
  const routes = [
    authRoutes,
    dashboardRoutes,
    accountRoutes,

    // core ERP / supply chain
    farmRoutes,
    rawLotRoutes,
    rawAreaRoutes,
    warehouseRoutes,
    inventoryRoutes,
    inventoryTransactionRoutes,
    productionRoutes,
    lotLinkRoutes,
    traceEventRoutes,
    traceRoutes,

    // support modules
    warehouseManagerRoutes,
    bomRoutes,

    // system modules
    filesRoutes,
    userRoutes,
  ];

  for (const route of routes) {
    const handled = await route(req, res);
    if (handled !== false) return true;
  }

  return false;
}

module.exports = appRouter;