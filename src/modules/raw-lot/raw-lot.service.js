const { randomUUID } = require("crypto");
const repository = require("./raw-lot.repository");
const farmRepository = require("../farm/farm.repository");
const traceEventRepository = require("../trace-event/trace-event.repository");
const { logEvent } = require("./raw-lot.events");
const {
  ConflictError,
  NotFoundError,
  BadRequestError,
} = require("../../core/app-errors");

async function getAllRawLots() {
  return repository.findAll();
}

async function getRawLotById(id) {
  const rawLot = await repository.findById(id);

  if (!rawLot) {
    throw new NotFoundError("Raw lot not found");
  }

  return rawLot;
}

async function createRawLot(data) {
  const existed = await repository.findByCode(data.rawLotCode);
  if (existed) {
    throw new ConflictError("Raw lot code already exists");
  }

  const farm = await farmRepository.findById(data.farmId);
  if (!farm) {
    throw new NotFoundError("Farm not found");
  }

  if (Number(data.quantity) < 0) {
    throw new BadRequestError("Quantity must be greater than or equal to 0");
  }

  const timestamp = new Date().toISOString();

  const rawLot = {
    id: randomUUID(),
    rawLotCode: data.rawLotCode,
    farmId: data.farmId,
    species: data.species,
    harvestDate: data.harvestDate,
    quantity: Number(data.quantity),
    unit: data.unit || "kg",
    status: data.status || "available",
    note: data.note || "",
    createdAt: timestamp,
    updatedAt: null,
  };

  await repository.insert(rawLot);

  // ghi trace event raw-lot-created
  await traceEventRepository.insert({
    id: randomUUID(),
    eventType: "harvest",
    entityType: "raw-lot",
    entityId: rawLot.id,
    lotCode: rawLot.rawLotCode,
    itemCode: "",
    warehouseId: "",
    referenceType: "raw-lot",
    referenceCode: rawLot.rawLotCode,
    quantity: rawLot.quantity,
    unit: rawLot.unit,
    fromState: "",
    toState: "available",
    timestamp,
    note: `Raw lot ${rawLot.rawLotCode} created from farm ${farm.farmName}`,
    createdAt: timestamp,
  });

  logEvent("RAW_LOT_CREATED", rawLot);

  return rawLot;
}

async function updateRawLot(id, data) {
  const existed = await repository.findById(id);
  if (!existed) {
    throw new NotFoundError("Raw lot not found");
  }

  if (data.rawLotCode && data.rawLotCode !== existed.rawLotCode) {
    const codeUsed = await repository.findByCode(data.rawLotCode);
    if (codeUsed) {
      throw new ConflictError("Raw lot code already exists");
    }
  }

  if (data.farmId) {
    const farm = await farmRepository.findById(data.farmId);
    if (!farm) {
      throw new NotFoundError("Farm not found");
    }
  }

  if (data.quantity !== undefined && Number(data.quantity) < 0) {
    throw new BadRequestError("Quantity must be greater than or equal to 0");
  }

  const payload = {
    ...data,
  };

  if (payload.quantity !== undefined) {
    payload.quantity = Number(payload.quantity);
  }

  const updated = await repository.updateById(id, payload);

  logEvent("RAW_LOT_UPDATED", updated);

  return updated;
}

async function deleteRawLot(id) {
  const deleted = await repository.deleteById(id);

  if (!deleted) {
    throw new NotFoundError("Raw lot not found");
  }

  logEvent("RAW_LOT_DELETED", { id });

  return true;
}

module.exports = {
  getAllRawLots,
  getRawLotById,
  createRawLot,
  updateRawLot,
  deleteRawLot,
};