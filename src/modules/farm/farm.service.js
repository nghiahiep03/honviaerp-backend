const { randomUUID } = require("crypto");
const repository = require("./farm.repository");
const { logFarmEvent } = require("./farm.events");
const {
  ConflictError,
  NotFoundError,
} = require("../../core/app-errors");

async function getAllFarms() {
  return repository.findAll();
}

async function getFarmById(id) {
  const farm = await repository.findById(id);

  if (!farm) {
    throw new NotFoundError("Farm not found");
  }

  return farm;
}

async function createFarm(data) {
  const existed = await repository.findByFarmCode(data.farmCode);
  if (existed) {
    throw new ConflictError("Farm code already exists");
  }

  const farm = {
    id: randomUUID(),
    farmCode: data.farmCode,
    farmName: data.farmName,
    location: data.location,
    owner: data.owner || "",
    area: data.area !== undefined ? Number(data.area) : 0,
    areaUnit: data.areaUnit || "ha",
    species: data.species || "",
    status: data.status || "active",
    note: data.note || "",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  };

  await repository.insert(farm);
  logFarmEvent("FARM_CREATED", farm);

  return farm;
}

async function updateFarm(id, data) {
  const existed = await repository.findById(id);
  if (!existed) {
    throw new NotFoundError("Farm not found");
  }

  if (data.farmCode && data.farmCode !== existed.farmCode) {
    const codeUsed = await repository.findByFarmCode(data.farmCode);
    if (codeUsed) {
      throw new ConflictError("Farm code already exists");
    }
  }

  const payload = { ...data };
  if (payload.area !== undefined) {
    payload.area = Number(payload.area);
  }

  const updated = await repository.updateById(id, payload);
  logFarmEvent("FARM_UPDATED", updated);

  return updated;
}

async function deleteFarm(id) {
  const deleted = await repository.deleteById(id);

  if (!deleted) {
    throw new NotFoundError("Farm not found");
  }

  logFarmEvent("FARM_DELETED", { id });
  return true;
}

module.exports = {
  getAllFarms,
  getFarmById,
  createFarm,
  updateFarm,
  deleteFarm,
};