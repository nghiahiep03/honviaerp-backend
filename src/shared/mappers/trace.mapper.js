const traceEventSchema = require("../schemas/trace-event.schema");

function toTraceEntity(data = {}) {
  return traceEventSchema(data);
}

function toTraceResponse(data = {}) {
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
    createdAt: data.createdAt || null,
  };
}

function toTraceListResponse(items = []) {
  return items.map(toTraceResponse);
}

module.exports = {
  toTraceEntity,
  toTraceResponse,
  toTraceListResponse,
};