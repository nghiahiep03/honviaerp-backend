const warehouseRepository = require("../warehouse/warehouse.repository");
const rawAreaRepository = require("../raw-area/raw-area.repository");
const productionRepository = require("../production/production.repository");
const traceRepository = require("../trace/trace.repository");
const bomRepository = require("../bom/bom.repository");
const accountRepository = require("../account/account.repository");
const userService = require("../user/user.service");

async function getDashboardData() {
  const [
    warehouses,
    rawAreas,
    productions,
    traces,
    boms,
    accounts,
    users,
  ] = await Promise.all([
    warehouseRepository.findAll(),
    rawAreaRepository.findAll(),
    productionRepository.findAll(),
    traceRepository.findAll(),
    bomRepository.findAll(),
    accountRepository.findAll(),
    userService.getAllUsers(),
  ]);

  return {
    warehouses,
    rawAreas,
    productions,
    traces,
    boms,
    accounts,
    users,
  };
}

module.exports = {
  getDashboardData,
};