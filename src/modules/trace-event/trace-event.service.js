const { randomUUID } = require("crypto");
const repository = require("./trace-event.repository");
const { logEvent } = require("./trace-event.events");
const { NotFoundError } = require("../../core/app-errors");

async function getAllTraceEvents() {
  return repository.findAll();
}

async function getTraceEventById(id) {
  const event = await repository.findById(id);

  if (!event) {
    throw new NotFoundError("Trace event not found");
  }

  return event;
}

async function createTraceEvent(data) {
  const traceEvent = {
    id: randomUUID(),
    eventType: data.eventType,
    entityType: data.entityType,
    entityId: data.entityId,
    lotCode: data.lotCode,
    itemCode: data.itemCode || "",
    warehouseId: data.warehouseId || "",
    referenceType: data.referenceType || "",
    referenceCode: data.referenceCode || "",
    quantity: data.quantity !== undefined ? Number(data.quantity) : null,
    unit: data.unit || "",
    fromState: data.fromState || "",
    toState: data.toState || "",
    timestamp: data.timestamp || new Date().toISOString(),
    note: data.note || "",
    createdAt: new Date().toISOString(),
  };

  await repository.insert(traceEvent);

  logEvent("TRACE_EVENT_CREATED", traceEvent);

  return traceEvent;
}

module.exports = {
  getAllTraceEvents,
  getTraceEventById,
  createTraceEvent,
};