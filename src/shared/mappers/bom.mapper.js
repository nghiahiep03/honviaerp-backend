const bomSchema = require("../schemas/bom.schema");

function normalizeBomItems(items = []) {
  if (!Array.isArray(items)) return [];

  return items.map((item) => ({
    materialCode: item.materialCode || "",
    materialName: item.materialName || "",
    quantity: Number(item.quantity || 0),
    unit: item.unit || "",
    lossRate: Number(item.lossRate || 0),
    note: item.note || "",
  }));
}

function toBomEntity(data = {}) {
  return bomSchema({
    ...data,
    items: normalizeBomItems(data.items),
  });
}

function toBomResponse(data = {}) {
  return {
    id: data.id || "",
    bomCode: data.bomCode || "",
    productCode: data.productCode || "",
    productName: data.productName || "",
    version: data.version || "",
    isActive: data.isActive !== undefined ? data.isActive : true,
    items: normalizeBomItems(data.items),
    note: data.note || "",
    createdAt: data.createdAt || null,
    updatedAt: data.updatedAt || null,
  };
}

function toBomListResponse(items = []) {
  return items.map(toBomResponse);
}

module.exports = {
  toBomEntity,
  toBomResponse,
  toBomListResponse,
  normalizeBomItems,
};