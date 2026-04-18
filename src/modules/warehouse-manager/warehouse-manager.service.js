const { randomUUID } = require("crypto");
const repository = require("./warehouse-manager.repository");
const {
  ConflictError,
  NotFoundError,
} = require("../../core/app-errors");

async function getAllStocks() {
  return repository.findAll();
}

async function getStockById(id) {
  const stock = await repository.findById(id);

  if (!stock) {
    throw new NotFoundError("Stock item not found");
  }

  return stock;
}

async function createStock(data) {
  const existed = await repository.findByWarehouseAndItem(
    data.warehouseId,
    data.itemCode,
    data.batchCode || ""
  );

  if (existed) {
    throw new ConflictError("Stock item already exists in this warehouse and batch");
  }

  const stock = {
    id: randomUUID(),
    warehouseId: data.warehouseId,
    itemCode: data.itemCode,
    itemName: data.itemName,
    batchCode: data.batchCode || "",
    quantity: Number(data.quantity),
    unit: data.unit || "pcs",
    minStock: data.minStock !== undefined ? Number(data.minStock) : 0,
    maxStock: data.maxStock !== undefined ? Number(data.maxStock) : 0,
    note: data.note || "",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  };

  await repository.insert(stock);
  return stock;
}

async function updateStock(id, data) {
  const existed = await repository.findById(id);

  if (!existed) {
    throw new NotFoundError("Stock item not found");
  }

  const payload = { ...data };

  if (payload.quantity !== undefined) payload.quantity = Number(payload.quantity);
  if (payload.minStock !== undefined) payload.minStock = Number(payload.minStock);
  if (payload.maxStock !== undefined) payload.maxStock = Number(payload.maxStock);

  return repository.updateById(id, payload);
}

async function deleteStock(id) {
  const deleted = await repository.deleteById(id);

  if (!deleted) {
    throw new NotFoundError("Stock item not found");
  }

  return true;
}

module.exports = {
  getAllStocks,
  getStockById,
  createStock,
  updateStock,
  deleteStock,
};