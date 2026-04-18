const { randomUUID } = require("crypto");
const repository = require("./inventory.repository");
const { logEvent } = require("./inventory.events");
const warehouseRepository = require("../warehouse/warehouse.repository");
const {
  ConflictError,
  NotFoundError,
  BadRequestError,
} = require("../../core/app-errors");

async function getAllInventories() {
  return repository.findAll();
}

async function getInventoryById(id) {
  const inventory = await repository.findById(id);

  if (!inventory) {
    throw new NotFoundError("Inventory not found");
  }

  return inventory;
}

async function createInventory(data) {
  const warehouse = await warehouseRepository.findById(data.warehouseId);
  if (!warehouse) {
    throw new NotFoundError("Warehouse not found");
  }

  if (Number(data.quantity) < 0) {
    throw new BadRequestError("Quantity must be greater than or equal to 0");
  }

  const existed = await repository.findDuplicate({
    warehouseId: data.warehouseId,
    itemCode: data.itemCode,
    lotCode: data.lotCode,
  });

  if (existed) {
    throw new ConflictError(
      "Inventory already exists for this warehouse, item, and lot"
    );
  }

  const inventory = {
    id: randomUUID(),
    warehouseId: data.warehouseId,
    itemCode: data.itemCode,
    itemName: data.itemName,
    lotCode: data.lotCode,
    quantity: Number(data.quantity),
    unit: data.unit || "kg",
    status: data.status || "available",
    note: data.note || "",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  };

  await repository.insert(inventory);

  logEvent("INVENTORY_CREATED", inventory);

  return inventory;
}

async function updateInventory(id, data) {
  const existed = await repository.findById(id);
  if (!existed) {
    throw new NotFoundError("Inventory not found");
  }

  if (data.warehouseId) {
    const warehouse = await warehouseRepository.findById(data.warehouseId);
    if (!warehouse) {
      throw new NotFoundError("Warehouse not found");
    }
  }

  if (data.quantity !== undefined && Number(data.quantity) < 0) {
    throw new BadRequestError("Quantity must be greater than or equal to 0");
  }

  const nextWarehouseId = data.warehouseId || existed.warehouseId;
  const nextItemCode = data.itemCode || existed.itemCode;
  const nextLotCode = data.lotCode || existed.lotCode;

  const duplicate = await repository.findDuplicate({
    warehouseId: nextWarehouseId,
    itemCode: nextItemCode,
    lotCode: nextLotCode,
  });

  if (duplicate && duplicate.id !== id) {
    throw new ConflictError(
      "Inventory already exists for this warehouse, item, and lot"
    );
  }

  const payload = {
    ...data,
  };

  if (payload.quantity !== undefined) {
    payload.quantity = Number(payload.quantity);
  }

  const updated = await repository.updateById(id, payload);

  logEvent("INVENTORY_UPDATED", updated);

  return updated;
}

async function deleteInventory(id) {
  const deleted = await repository.deleteById(id);

  if (!deleted) {
    throw new NotFoundError("Inventory not found");
  }

  logEvent("INVENTORY_DELETED", { id });

  return true;
}

module.exports = {
  getAllInventories,
  getInventoryById,
  createInventory,
  updateInventory,
  deleteInventory,
};