const { required, validateFields, minLength } = require("../../core/validator");

const ALLOWED_EVENT_TYPES = ["inbound", "outbound", "transfer", "adjust"];

function validateCreateTrace(data = {}) {
  const error = validateFields([
    required(data.eventType, "Event type"),
    required(data.itemCode, "Item code"),
    required(data.batchCode, "Batch code"),
    required(data.warehouseId, "Warehouse ID"),
    required(data.quantity, "Quantity"),
  ]);

  if (error) return error;

  if (!ALLOWED_EVENT_TYPES.includes(data.eventType)) {
    return "Event type is invalid";
  }

  const itemCodeError = minLength(data.itemCode, 2, "Item code");
  if (itemCodeError) return itemCodeError;

  const batchCodeError = minLength(data.batchCode, 2, "Batch code");
  if (batchCodeError) return batchCodeError;

  if (Number(data.quantity) <= 0) {
    return "Quantity must be greater than 0";
  }

  return null;
}

module.exports = {
  validateCreateTrace,
  ALLOWED_EVENT_TYPES,
};