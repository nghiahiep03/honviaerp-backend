const {
  required,
  validateFields,
  minLength,
  maxLength,
  isNumber,
  nonNegativeNumber,
  isEnum,
  isISODate,
} = require("../../core/validator");

const ALLOWED_EVENT_TYPES = [
  "harvest",
  "receiving",
  "stock-in",
  "stock-out",
  "production-consume",
  "production-output",
  "packing",
  "shipment",
  "adjustment",
];

const ALLOWED_ENTITY_TYPES = [
  "raw-lot",
  "inventory",
  "production",
  "shipment",
  "packing",
];

function validateCreateTraceEvent(data = {}) {
  // required fields
  const error = validateFields([
    required(data.eventType, "Event type"),
    required(data.entityType, "Entity type"),
    required(data.entityId, "Entity ID"),
    required(data.lotCode, "Lot code"),
  ]);
  if (error) return error;

  // event type
  const typeError = isEnum(data.eventType, ALLOWED_EVENT_TYPES, "Event type");
  if (typeError) return typeError;

  // entity type
  const entityTypeError = isEnum(data.entityType, ALLOWED_ENTITY_TYPES, "Entity type");
  if (entityTypeError) return entityTypeError;

  // lot code
  const lotCodeError =
    minLength(data.lotCode, 2, "Lot code") ||
    maxLength(data.lotCode, 50, "Lot code");
  if (lotCodeError) return lotCodeError;

  // quantity — không được âm nếu có
  if (data.quantity !== undefined) {
    const quantityError =
      isNumber(data.quantity, "Quantity") ||
      nonNegativeNumber(data.quantity, "Quantity");
    if (quantityError) return quantityError;
  }

  // timestamp
  if (data.timestamp) {
    const timestampError = isISODate(data.timestamp, "Timestamp");
    if (timestampError) return timestampError;
  }

  // item code
  if (data.itemCode) {
    const itemCodeError = maxLength(data.itemCode, 50, "Item code");
    if (itemCodeError) return itemCodeError;
  }

  // note
  if (data.note) {
    const noteError = maxLength(data.note, 500, "Note");
    if (noteError) return noteError;
  }

  return null;
}

module.exports = {
  validateCreateTraceEvent,
};