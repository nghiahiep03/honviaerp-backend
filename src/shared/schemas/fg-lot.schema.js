function fgLotSchema(data = {}) {
  return {
    id: data.id || "",
    fgCode: data.fgCode || "",
    fgName: data.fgName || "",
    batchCode: data.batchCode || "",
    quantity: Number(data.quantity || 0),
    unit: data.unit || "pcs",
    warehouseId: data.warehouseId || "",
    productionOrderId: data.productionOrderId || "",
    status: data.status || "available",
    note: data.note || "",
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = fgLotSchema;