const {
  required,
  validateFields,
  minLength,
  maxLength,
  isNumber,
  nonNegativeNumber,
  isEnum,
} = require("../../core/validator");

const ALLOWED_STATUS = ["available", "reserved", "damaged", "blocked"];

function validateCreateInventory(data = {}) {
  // required fields
  const error = validateFields([
    required(data.warehouseId, "Warehouse ID"),
    required(data.itemCode, "Item code"),
    required(data.itemName, "Item name"),
    required(data.lotCode, "Lot code"),
    required(data.quantity, "Quantity"),
  ]);
  if (error) return error;

  // item code
  const itemCodeError =
    minLength(data.itemCode, 2, "Item code") ||
    maxLength(data.itemCode, 50, "Item code");
  if (itemCodeError) return itemCodeError;

  // item name
  const itemNameError = maxLength(data.itemName, 200, "Item name");
  if (itemNameError) return itemNameError;

  // lot code
  const lotCodeError =
    minLength(data.lotCode, 2, "Lot code") ||
    maxLength(data.lotCode, 50, "Lot code");
  if (lotCodeError) return lotCodeError;

  // quantity — không được âm
  const quantityError =
    isNumber(data.quantity, "Quantity") ||
    nonNegativeNumber(data.quantity, "Quantity");
  if (quantityError) return quantityError;

  // reserved quantity
  if (data.reservedQuantity !== undefined) {
    const reservedError =
      isNumber(data.reservedQuantity, "Reserved quantity") ||
      nonNegativeNumber(data.reservedQuantity, "Reserved quantity");
    if (reservedError) return reservedError;

    if (Number(data.reservedQuantity) > Number(data.quantity)) {
      return "Reserved quantity cannot exceed total quantity";
    }
  }

  // status
  const statusError = isEnum(data.status, ALLOWED_STATUS, "Status");
  if (statusError) return statusError;

  // note
  if (data.note) {
    const noteError = maxLength(data.note, 500, "Note");
    if (noteError) return noteError;
  }

  return null;
}

function validateUpdateInventory(data = {}) {
  if (data.itemCode) {
    const itemCodeError =
      minLength(data.itemCode, 2, "Item code") ||
      maxLength(data.itemCode, 50, "Item code");
    if (itemCodeError) return itemCodeError;
  }

  if (data.lotCode) {
    const lotCodeError =
      minLength(data.lotCode, 2, "Lot code") ||
      maxLength(data.lotCode, 50, "Lot code");
    if (lotCodeError) return lotCodeError;
  }

  if (data.quantity !== undefined) {
    const quantityError =
      isNumber(data.quantity, "Quantity") ||
      nonNegativeNumber(data.quantity, "Quantity");
    if (quantityError) return quantityError;
  }

  if (data.reservedQuantity !== undefined) {
    const reservedError =
      isNumber(data.reservedQuantity, "Reserved quantity") ||
      nonNegativeNumber(data.reservedQuantity, "Reserved quantity");
    if (reservedError) return reservedError;

    if (
      data.quantity !== undefined &&
      Number(data.reservedQuantity) > Number(data.quantity)
    ) {
      return "Reserved quantity cannot exceed total quantity";
    }
  }

  const statusError = isEnum(data.status, ALLOWED_STATUS, "Status");
  if (statusError) return statusError;

  if (data.note) {
    const noteError = maxLength(data.note, 500, "Note");
    if (noteError) return noteError;
  }

  return null;
}

module.exports = {
  validateCreateInventory,
  validateUpdateInventory,
};