const farmSchema = require("../schemas/farm.schema");

function toFarmEntity(data = {}) {
  return farmSchema(data);
}

function toFarmResponse(data = {}) {
  return {
    id: data.id || "",
    farmCode: data.farmCode || "",
    farmName: data.farmName || "",
    location: data.location || "",
    owner: data.owner || "",
    area: Number(data.area || 0),
    areaUnit: data.areaUnit || "ha",
    species: data.species || "",
    status: data.status || "active",
    note: data.note || "",
    createdAt: data.createdAt || null,
    updatedAt: data.updatedAt || null,
  };
}

function toFarmListResponse(items = []) {
  return items.map(toFarmResponse);
}

module.exports = {
  toFarmEntity,
  toFarmResponse,
  toFarmListResponse,
};