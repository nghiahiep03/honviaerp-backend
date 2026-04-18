const {
  required,
  validateFields,
} = require("../../core/validator");

const ALLOWED_TYPES = ["stock-in", "stock-out"];

function validateEnum(value, allowed, fieldName) {
  if (!allowed.includes(value)) {
    return `${fieldName} is invalid`;
  }
  return null;
}

function validateCreateTransaction(data = {}) {
  const error = validateFields([
    required(data.transactionType, "Transaction type"),
    required(data.warehouseId, "Warehouse ID"),
    required(data.itemCode, "Item code"),
    required(data.lotCode, "Lot code"),
    required(data.quantity, "Quantity"),
  ]);

  if (error) return error;

  const typeError = validateEnum(
    data.transactionType,
    ALLOWED_TYPES,
    "Transaction type"
  );
  if (typeError) return typeError;

  if (Number.isNaN(Number(data.quantity))) {
    return "Quantity must be a number";
  }

  return null;
}

module.exports = {
  validateCreateTransaction,
};