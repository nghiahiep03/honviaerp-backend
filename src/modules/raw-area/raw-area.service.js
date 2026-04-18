const { randomUUID } = require("crypto");
const repository = require("./raw-area.repository");
const {
  ConflictError,
  NotFoundError,
} = require("../../core/app-errors");

async function getAllRawAreas() {
  return repository.findAll();
}

async function getRawAreaById(id) {
  const rawArea = await repository.findById(id);

  if (!rawArea) {
    throw new NotFoundError("Raw material not found");
  }

  return rawArea;
}

async function createRawArea(data) {
  const existed = await repository.findByMaterialCode(data.materialCode);
  if (existed) {
    throw new ConflictError("Material code already exists");
  }

  const rawArea = {
    id: randomUUID(),
    materialCode: data.materialCode,
    materialName: data.materialName,
    category: data.category || "",
    unit: data.unit,
    specification: data.specification || "",
    origin: data.origin || "",
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: new Date().toISOString(),
    updatedAt: null,
  };

  await repository.insert(rawArea);
  return rawArea;
}

async function updateRawArea(id, data) {
  const existed = await repository.findById(id);
  if (!existed) {
    throw new NotFoundError("Raw material not found");
  }

  if (data.materialCode && data.materialCode !== existed.materialCode) {
    const codeUsed = await repository.findByMaterialCode(data.materialCode);
    if (codeUsed) {
      throw new ConflictError("Material code already exists");
    }
  }

  return repository.updateById(id, data);
}

async function deleteRawArea(id) {
  const deleted = await repository.deleteById(id);

  if (!deleted) {
    throw new NotFoundError("Raw material not found");
  }

  return true;
}

module.exports = {
  getAllRawAreas,
  getRawAreaById,
  createRawArea,
  updateRawArea,
  deleteRawArea,
};