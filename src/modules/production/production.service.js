const { randomUUID } = require("crypto");
const productionRepository = require("./production.repository");
const rawLotRepository = require("../raw-lot/raw-lot.repository");
const inventoryRepository = require("../inventory/inventory.repository");
const inventoryTransactionRepository = require("../inventory-transaction/inventory-transaction.repository");
const traceEventRepository = require("../trace-event/trace-event.repository");
const lotLinkRepository = require("../lot-link/lot-link.repository");

function nowIso() {
  return new Date().toISOString();
}

function roundNumber(value) {
  return Number(Number(value).toFixed(6));
}

async function createProduction(data) {
  const timestamp = nowIso();

  const existingProduction = await productionRepository.getByCode(
    data.productionCode
  );
  if (existingProduction) {
    throw new Error("Production code already exists");
  }

  const rawLot = await rawLotRepository.findById(data.rawLotId);
  if (!rawLot) {
    throw new Error("Raw lot not found");
  }

  const sourceInventory = await inventoryRepository.findById(
    data.sourceInventoryId
  );
  if (!sourceInventory) {
    throw new Error("Source inventory not found");
  }

  const consumeQty = Number(data.consumeQuantity);
  const outputQty = Number(data.outputQuantity);

  if (consumeQty <= 0) {
    throw new Error("Consume quantity must be greater than 0");
  }

  if (outputQty <= 0) {
    throw new Error("Output quantity must be greater than 0");
  }

  if (Number.isNaN(consumeQty)) {
    throw new Error("Consume quantity must be a number");
  }

  if (Number.isNaN(outputQty)) {
    throw new Error("Output quantity must be a number");
  }

  if (Number(sourceInventory.availableQuantity) < consumeQty) {
    throw new Error("Insufficient available quantity in source inventory");
  }

  const newSourceQty = roundNumber(Number(sourceInventory.quantity) - consumeQty);
  const newSourceAvailableQty = roundNumber(
    Number(sourceInventory.availableQuantity) - consumeQty
  );

  const updatedSourceInventory = await inventoryRepository.updateById(
    sourceInventory.id,
    {
      quantity: newSourceQty,
      availableQuantity: newSourceAvailableQty,
      status: newSourceQty > 0 ? "available" : "consumed",
      updatedAt: timestamp,
    }
  );

  // dùng findDuplicate thay vì findByWarehouseItemLot
  let fgInventory = await inventoryRepository.findDuplicate({
    warehouseId: data.targetWarehouseId,
    itemCode: data.fgItemCode,
    lotCode: data.fgLotCode,
  });

  if (!fgInventory) {
    fgInventory = await inventoryRepository.insert({
      id: randomUUID(),
      warehouseId: data.targetWarehouseId,
      itemCode: data.fgItemCode,
      itemName: data.fgItemName || "",
      lotCode: data.fgLotCode,
      quantity: outputQty,
      reservedQuantity: 0,
      availableQuantity: outputQty,
      unit: data.outputUnit || sourceInventory.unit || "kg",
      status: "available",
      note: `Created from production ${data.productionCode}`,
      createdAt: timestamp,
      updatedAt: timestamp,
    });
  } else {
    fgInventory = await inventoryRepository.updateById(fgInventory.id, {
      itemName: data.fgItemName || fgInventory.itemName || "",
      quantity: roundNumber(Number(fgInventory.quantity) + outputQty),
      availableQuantity: roundNumber(
        Number(fgInventory.availableQuantity) + outputQty
      ),
      unit: data.outputUnit || fgInventory.unit || sourceInventory.unit || "kg",
      status: "available",
      updatedAt: timestamp,
    });
  }

  const production = await productionRepository.insert({
    id: randomUUID(),
    productionCode: data.productionCode,
    rawLotId: rawLot.id,
    sourceInventoryId: sourceInventory.id,
    sourceLotCode: rawLot.rawLotCode,
    sourceItemCode: sourceInventory.itemCode,
    consumeQuantity: consumeQty,
    fgInventoryId: fgInventory.id,
    fgLotCode: data.fgLotCode,
    fgItemCode: data.fgItemCode,
    fgItemName: data.fgItemName || "",
    outputQuantity: outputQty,
    inputWarehouseId: sourceInventory.warehouseId,
    outputWarehouseId: data.targetWarehouseId,
    unit: data.outputUnit || sourceInventory.unit || "kg",
    status: "completed",
    note: data.note || "",
    createdAt: timestamp,
    updatedAt: timestamp,
  });

  await inventoryTransactionRepository.insert({
    id: randomUUID(),
    transactionCode: `ITX-OUT-${Date.now()}`,
    transactionType: "stock-out",
    inventoryId: sourceInventory.id,
    warehouseId: sourceInventory.warehouseId,
    itemCode: sourceInventory.itemCode,
    lotCode: rawLot.rawLotCode,
    quantity: consumeQty,
    unit: sourceInventory.unit || "kg",
    balanceAfter: updatedSourceInventory.quantity,
    referenceType: "production",
    referenceCode: data.productionCode,
    note: `Consume raw material for production ${data.productionCode}`,
    createdAt: timestamp,
  });

  await inventoryTransactionRepository.insert({
    id: randomUUID(),
    transactionCode: `ITX-IN-${Date.now()}`,
    transactionType: "stock-in",
    inventoryId: fgInventory.id,
    warehouseId: fgInventory.warehouseId,
    itemCode: fgInventory.itemCode,
    lotCode: fgInventory.lotCode,
    quantity: outputQty,
    unit: fgInventory.unit || "kg",
    balanceAfter: fgInventory.quantity,
    referenceType: "production",
    referenceCode: data.productionCode,
    note: `Production output for ${data.productionCode}`,
    createdAt: timestamp,
  });

  await traceEventRepository.insert({
    id: randomUUID(),
    eventType: "production-consume",
    entityType: "inventory",
    entityId: sourceInventory.id,
    lotCode: rawLot.rawLotCode,
    itemCode: sourceInventory.itemCode,
    warehouseId: sourceInventory.warehouseId,
    referenceType: "production",
    referenceCode: data.productionCode,
    quantity: consumeQty,
    unit: sourceInventory.unit || "kg",
    fromState: "available",
    toState: "consumed",
    timestamp,
    note: "Consume raw material for production",
    createdAt: timestamp,
  });

  await traceEventRepository.insert({
    id: randomUUID(),
    eventType: "production-output",
    entityType: "inventory",
    entityId: fgInventory.id,
    lotCode: fgInventory.lotCode,
    itemCode: fgInventory.itemCode,
    warehouseId: fgInventory.warehouseId,
    referenceType: "production",
    referenceCode: data.productionCode,
    quantity: outputQty,
    unit: fgInventory.unit || "kg",
    fromState: "in-production",
    toState: "available",
    timestamp,
    note: "Create finished goods from production",
    createdAt: timestamp,
  });

  await lotLinkRepository.insert({
    id: randomUUID(),
    parentLotCode: rawLot.rawLotCode,
    childLotCode: data.fgLotCode,
    linkType: "production",
    referenceType: "production",
    referenceCode: data.productionCode,
    consumeQuantity: consumeQty,
    outputQuantity: outputQty,
    note: `Link raw lot ${rawLot.rawLotCode} to FG lot ${data.fgLotCode}`,
    createdAt: timestamp,
  });

  return {
    production,
    rawLot,
    sourceInventory: updatedSourceInventory,
    fgInventory,
  };
}

async function getAllProductions() {
  return productionRepository.getAll();
}

async function getProductionById(id) {
  return productionRepository.getById(id);
}

module.exports = {
  createProduction,
  getAllProductions,
  getProductionById,
};