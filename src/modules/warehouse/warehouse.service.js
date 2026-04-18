const { randomUUID } = require("crypto");
const repository = require("./warehouse.repository");
const { logEvent } = require("./warehouse.events");
const {
  ConflictError,
  NotFoundError,
} = require("../../core/app-errors");

async function getAllWarehouses() {
  return repository.findAll();
}

async function getWarehouseById(id) {
  const warehouse = await repository.findById(id);

  if (!warehouse) {
    throw new NotFoundError("Warehouse not found");
  }

  return warehouse;
}

async function createWarehouse(data) {
  const existed = await repository.findByCode(data.warehouseCode);
  if (existed) {
    throw new ConflictError("Warehouse code already exists");
  }

  const warehouse = {
    id: randomUUID(),
    warehouseCode: data.warehouseCode,
    warehouseName: data.warehouseName,
    warehouseType: data.warehouseType || "raw",
    location: data.location || "",
    manager: data.manager || "",
    status: data.status || "active",
    note: data.note || "",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  };

  await repository.insert(warehouse);

  logEvent("WAREHOUSE_CREATED", warehouse);

  return warehouse;
}

async function updateWarehouse(id, data) {
  const existed = await repository.findById(id);
  if (!existed) {
    throw new NotFoundError("Warehouse not found");
  }

  if (
    data.warehouseCode &&
    data.warehouseCode !== existed.warehouseCode
  ) {
    const codeUsed = await repository.findByCode(data.warehouseCode);
    if (codeUsed) {
      throw new ConflictError("Warehouse code already exists");
    }
  }

  const payload = {
    ...data,
  };

  const updated = await repository.updateById(id, payload);

  logEvent("WAREHOUSE_UPDATED", updated);

  return updated;
}

async function deleteWarehouse(id) {
  const deleted = await repository.deleteById(id);

  if (!deleted) {
    throw new NotFoundError("Warehouse not found");
  }

  logEvent("WAREHOUSE_DELETED", { id });

  return true;
}

module.exports = {
  getAllWarehouses,
  getWarehouseById,
  createWarehouse,
  updateWarehouse,
  deleteWarehouse,
};