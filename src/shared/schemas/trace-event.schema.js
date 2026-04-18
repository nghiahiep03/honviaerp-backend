function traceEventSchema(data = {}) {
  return {
    id: data.id || "",
    eventType: data.eventType || "",
    itemCode: data.itemCode || "",
    batchCode: data.batchCode || "",
    warehouseId: data.warehouseId || "",
    quantity: Number(data.quantity || 0),
    unit: data.unit || "pcs",
    actor: data.actor || "system",
    note: data.note || "",
    referenceNo: data.referenceNo || "",
    createdAt: data.createdAt || new Date().toISOString(),
  };
}

module.exports = traceEventSchema;