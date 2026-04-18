function stockLotSchema(data = {}) {
  return {
    id: data.id || "",
    warehouseId: data.warehouseId || "",
    itemCode: data.itemCode || "",
    itemName: data.itemName || "",
    batchCode: data.batchCode || "",
    quantity: Number(data.quantity || 0),
    unit: data.unit || "pcs",
    minStock: Number(data.minStock || 0),
    maxStock: Number(data.maxStock || 0),
    note: data.note || "",
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = stockLotSchema;