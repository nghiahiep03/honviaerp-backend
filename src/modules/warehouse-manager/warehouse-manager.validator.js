const { required, validateFields, minLength } = require("../../core/validator");

function validateCreateStock(data = {}) {
  const error = validateFields([
    required(data.warehouseId, "Warehouse ID"),
    required(data.itemCode, "Item code"),
    required(data.itemName, "Item name"),
    required(data.quantity, "Quantity"),
  ]);

  if (error) return error;

  const itemCodeError = minLength(data.itemCode, 2, "Item code");
  if (itemCodeError) return itemCodeError;

  if (Number(data.quantity) < 0) {
    return "Quantity must be greater than or equal to 0";
  }

  return null;
}

function validateUpdateStock(data = {}) {
  if (data.itemCode) {
    const itemCodeError = minLength(data.itemCode, 2, "Item code");
    if (itemCodeError) return itemCodeError;
  }

  if (data.quantity !== undefined && Number(data.quantity) < 0) {
    return "Quantity must be greater than or equal to 0";
  }

  return null;
}

module.exports = {
  validateCreateStock,
  validateUpdateStock,
};