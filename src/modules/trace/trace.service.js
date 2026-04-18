const rawLotRepository = require("../raw-lot/raw-lot.repository");
const farmRepository = require("../farm/farm.repository");
const productionRepository = require("../production/production.repository");
const inventoryRepository = require("../inventory/inventory.repository");
const transactionRepository = require("../inventory-transaction/inventory-transaction.repository");
const traceEventRepository = require("../trace-event/trace-event.repository");
const lotLinkRepository = require("../lot-link/lot-link.repository");

const { NotFoundError } = require("../../core/app-errors");

/**
 * TRACE THEO RAW LOT
 */
async function traceByRawLotCode(rawLotCode) {
  const rawLots = await rawLotRepository.findAll();
  const rawLot = rawLots.find((x) => x.rawLotCode === rawLotCode);

  if (!rawLot) {
    throw new NotFoundError("Raw lot not found");
  }

  const farm = await farmRepository.findById(rawLot.farmId);

  const productions = await productionRepository.findBySourceLotCode(
    rawLotCode
  );

  const fgLotCodes = productions.map((p) => p.fgLotCode);

  const inventories = await inventoryRepository.findAll();
  const transactions = await transactionRepository.findAll();
  const events = await traceEventRepository.findAll();

  return {
    type: "raw-lot-trace",
    rawLot,
    farm,
    productions,
    fgLots: fgLotCodes,
    inventories: inventories.filter(
      (i) =>
        i.lotCode === rawLotCode || fgLotCodes.includes(i.lotCode)
    ),
    transactions: transactions.filter(
      (t) =>
        t.lotCode === rawLotCode || fgLotCodes.includes(t.lotCode)
    ),
    events: events.filter(
      (e) =>
        e.lotCode === rawLotCode || fgLotCodes.includes(e.lotCode)
    ),
  };
}

/**
 * TRACE THEO FG LOT
 */
async function traceByFgLotCode(fgLotCode) {
  const productions = await productionRepository.findByFgLotCode(
    fgLotCode
  );

  if (!productions.length) {
    throw new NotFoundError("FG lot not found");
  }

  const production = productions[0];

  const rawLot = await rawLotRepository.findById(production.rawLotId);
  const farm = rawLot
    ? await farmRepository.findById(rawLot.farmId)
    : null;

  const inventories = await inventoryRepository.findAll();
  const transactions = await transactionRepository.findAll();
  const events = await traceEventRepository.findAll();

  return {
    type: "fg-lot-trace",
    production,
    rawLot,
    farm,
    inventories: inventories.filter((i) => i.lotCode === fgLotCode),
    transactions: transactions.filter((t) => t.lotCode === fgLotCode),
    events: events.filter((e) => e.lotCode === fgLotCode),
  };
}

/**
 * TIMELINE
 */
async function getTraceTimeline(lotCode) {
  const events = await traceEventRepository.findByLotCode(lotCode);

  return events.sort(
    (a, b) => new Date(a.timestamp) - new Date(b.timestamp)
  );
}

/**
 * LINEAGE (CHA - CON)
 */
async function getLotLineage(lotCode) {
  const parents = await lotLinkRepository.findByChildLotCode(lotCode);
  const children = await lotLinkRepository.findByParentLotCode(lotCode);

  return {
    lotCode,
    parents,
    children,
  };
}

module.exports = {
  traceByRawLotCode,
  traceByFgLotCode,
  getTraceTimeline,
  getLotLineage,
};