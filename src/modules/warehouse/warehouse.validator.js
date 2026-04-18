const {
  required,
  validateFields,
  minLength,
} = require("../../core/validator");

const ALLOWED_WAREHOUSE_TYPES = ["raw", "wip", "fg", "cold", "transit"];
const ALLOWED_STATUS = ["active", "inactive", "maintenance"];

function validateEnum(value, allowedValues, fieldName) {
  if (value === undefined || value === null || value === "") return null;

  if (!allowedValues.includes(value)) {
    return `${fieldName} is invalid`;
  }

  return null;
}

function validateCreateWarehouse(data = {}) {
  const error = validateFields([
    required(data.warehouseName, "Warehouse name"),
    required(data.warehouseCode, "Warehouse code"),
    required(data.warehouseType, "Warehouse type"),
  ]);

  if (error) return error;

  const codeError = minLength(data.warehouseCode, 2, "Warehouse code");
  if (codeError) return codeError;

  const typeError = validateEnum(
    data.warehouseType,
    ALLOWED_WAREHOUSE_TYPES,
    "Warehouse type"
  );
  if (typeError) return typeError;

  const statusError = validateEnum(data.status, ALLOWED_STATUS, "Status");
  if (statusError) return statusError;

  return null;
}

function validateUpdateWarehouse(data = {}) {
  if (data.warehouseCode) {
    const codeError = minLength(data.warehouseCode, 2, "Warehouse code");
    if (codeError) return codeError;
  }

  const typeError = validateEnum(
    data.warehouseType,
    ALLOWED_WAREHOUSE_TYPES,
    "Warehouse type"
  );
  if (typeError) return typeError;

  const statusError = validateEnum(data.status, ALLOWED_STATUS, "Status");
  if (statusError) return statusError;

  return null;
}

module.exports = {
  validateCreateWarehouse,
  validateUpdateWarehouse,
};