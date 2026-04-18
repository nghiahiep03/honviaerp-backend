const { randomUUID } = require("crypto");
const repository = require("./inventory-transaction.repository");
const inventoryRepository = require("../inventory/inventory.repository");
const traceEventRepository = require("../trace-event/trace-event.repository");
const { logEvent } = require("./inventory-transaction.events");
const {
  NotFoundError,
  BadRequestError,
} = require("../../core/app-errors");

async function getAllTransactions() {
  return repository.findAll();
}

async function getTransactionById(id) {
  const txn = await repository.findById(id);

  if (!txn) {
    throw new NotFoundError("Transaction not found");
  }

  return txn;
}

async function createTransaction(data) {
  const timestamp = new Date().toISOString();
  const inventory = await inventoryRepository.findAll();

  const item = inventory.find(
    (i) =>
      i.warehouseId === data.warehouseId &&
      i.itemCode === data.itemCode &&
      i.lotCode === data.lotCode
  );

  let beforeQty = item ? item.quantity : 0;
  let afterQty = beforeQty;

  if (data.transactionType === "stock-in") {
    afterQty = beforeQty + Number(data.quantity);
  }

  if (data.transactionType === "stock-out") {
    if (!item) {
      throw new NotFoundError("Inventory not found");
    }

    if (beforeQty < Number(data.quantity)) {
      throw new BadRequestError("Not enough stock");
    }

    afterQty = beforeQty - Number(data.quantity);
  }

  // update inventory
  if (item) {
    await inventoryRepository.updateById(item.id, {
      quantity: afterQty,
    });
  }

  const transaction = {
    id: randomUUID(),
    transactionType: data.transactionType,
    warehouseId: data.warehouseId,
    itemCode: data.itemCode,
    lotCode: data.lotCode,
    quantity: Number(data.quantity),
    beforeQuantity: beforeQty,
    afterQuantity: afterQty,
    note: data.note || "",
    createdAt: timestamp,
  };

  await repository.insert(transaction);

  // ghi trace event stock-in
  if (data.transactionType === "stock-in") {
    await traceEventRepository.insert({
      id: randomUUID(),
      eventType: "stock-in",
      entityType: "inventory",
      entityId: item ? item.id : "",
      lotCode: data.lotCode,
      itemCode: data.itemCode,
      warehouseId: data.warehouseId,
      referenceType: data.referenceType || "manual",
      referenceCode: data.referenceCode || "",
      quantity: Number(data.quantity),
      unit: data.unit || "kg",
      fromState: "pending",
      toState: "available",
      timestamp,
      note: data.note || "Stock in",
      createdAt: timestamp,
    });
  }

  // ghi trace event stock-out
  if (data.transactionType === "stock-out") {
    await traceEventRepository.insert({
      id: randomUUID(),
      eventType: "stock-out",
      entityType: "inventory",
      entityId: item ? item.id : "",
      lotCode: data.lotCode,
      itemCode: data.itemCode,
      warehouseId: data.warehouseId,
      referenceType: data.referenceType || "manual",
      referenceCode: data.referenceCode || "",
      quantity: Number(data.quantity),
      unit: data.unit || "kg",
      fromState: "available",
      toState: "consumed",
      timestamp,
      note: data.note || "Stock out",
      createdAt: timestamp,
    });
  }

  logEvent("TRANSACTION_CREATED", transaction);

  return transaction;
}

module.exports = {
  getAllTransactions,
  getTransactionById,
  createTransaction,
};