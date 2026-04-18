const { randomUUID } = require("crypto");
const repository = require("./bom.repository");
const { logBomEvent } = require("./bom.events");
const {
  ConflictError,
  NotFoundError,
} = require("../../core/app-errors");

function normalizeItems(items = []) {
  return items.map((item) => ({
    materialCode: item.materialCode,
    materialName: item.materialName,
    quantity: Number(item.quantity),
    unit: item.unit,
    lossRate: item.lossRate !== undefined ? Number(item.lossRate) : 0,
    note: item.note || "",
  }));
}

async function getAllBoms() {
  return repository.findAll();
}

async function getBomById(id) {
  const bom = await repository.findById(id);

  if (!bom) {
    throw new NotFoundError("BOM not found");
  }

  return bom;
}

async function createBom(data) {
  const existed = await repository.findByBomCode(data.bomCode);
  if (existed) {
    throw new ConflictError("BOM code already exists");
  }

  const bom = {
    id: randomUUID(),
    bomCode: data.bomCode,
    productCode: data.productCode,
    productName: data.productName,
    version: data.version,
    isActive: data.isActive !== undefined ? data.isActive : true,
    items: normalizeItems(data.items),
    note: data.note || "",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  };

  await repository.insert(bom);
  logBomEvent("BOM_CREATED", bom);

  return bom;
}

async function updateBom(id, data) {
  const existed = await repository.findById(id);
  if (!existed) {
    throw new NotFoundError("BOM not found");
  }

  if (data.bomCode && data.bomCode !== existed.bomCode) {
    const codeUsed = await repository.findByBomCode(data.bomCode);
    if (codeUsed) {
      throw new ConflictError("BOM code already exists");
    }
  }

  const payload = { ...data };

  if (payload.items) {
    payload.items = normalizeItems(payload.items);
  }

  const updated = await repository.updateById(id, payload);
  logBomEvent("BOM_UPDATED", updated);

  return updated;
}

async function deleteBom(id) {
  const deleted = await repository.deleteById(id);

  if (!deleted) {
    throw new NotFoundError("BOM not found");
  }

  logBomEvent("BOM_DELETED", { id });

  return true;
}

module.exports = {
  getAllBoms,
  getBomById,
  createBom,
  updateBom,
  deleteBom,
};