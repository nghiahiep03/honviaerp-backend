function productionSchema(data = {}) {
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
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = productionSchema;