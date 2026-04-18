const productionSchema = require("../schemas/production.schema");

function toProductionEntity(data = {}) {
  return productionSchema(data);
}

function toProductionResponse(data = {}) {
  return {
    id: data.id || "",
    orderCode: data.orderCode || "",
    productCode: data.productCode || "",
    productName: data.productName || "",
    plannedQuantity: Number(data.plannedQuantity || 0),
    completedQuantity: Number(data.completedQuantity || 0),
    unit: data.unit || "pcs",
    status: data.status || "planned",
    warehouseId: data.warehouseId || "",
    note: data.note || "",
    createdAt: data.createdAt || null,
    updatedAt: data.updatedAt || null,
  };
}

function toProductionListResponse(items = []) {
  return items.map(toProductionResponse);
}

module.exports = {
  toProductionEntity,
  toProductionResponse,
  toProductionListResponse,
};