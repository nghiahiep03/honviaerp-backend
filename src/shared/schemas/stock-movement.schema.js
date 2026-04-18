function stockMovementSchema(data = {}) {
  return {
    id: data.id || "",
    movementType: data.movementType || "",
    warehouseId: data.warehouseId || "",
    itemCode: data.itemCode || "",
    batchCode: data.batchCode || "",
    quantity: Number(data.quantity || 0),
    unit: data.unit || "pcs",
    referenceType: data.referenceType || "",
    referenceId: data.referenceId || "",
    actor: data.actor || "system",
    note: data.note || "",
    createdAt: data.createdAt || new Date().toISOString(),
  };
}

module.exports = stockMovementSchema;