const warehouseSchema = require("../schemas/warehouse.schema");

function toWarehouseEntity(data = {}) {
  return warehouseSchema(data);
}

function toWarehouseResponse(data = {}) {
  return {
    id: data.id || "",
    name: data.name || "",
    code: data.code || "",
    location: data.location || "",
    manager: data.manager || "",
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: data.createdAt || null,
    updatedAt: data.updatedAt || null,
  };
}

function toWarehouseListResponse(items = []) {
  return items.map(toWarehouseResponse);
}

module.exports = {
  toWarehouseEntity,
  toWarehouseResponse,
  toWarehouseListResponse,
};