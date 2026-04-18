const {
  required,
  validateFields,
  minLength,
  maxLength,
  isNumber,
  positiveNumber,
  noSpecialChars,
} = require("../../core/validator");

function validateCreateProduction(data = {}) {
  // required fields
  const error = validateFields([
    required(data.productionCode, "Production code"),
    required(data.rawLotId, "Raw lot ID"),
    required(data.sourceInventoryId, "Source inventory ID"),
    required(data.targetWarehouseId, "Target warehouse ID"),
    required(data.fgItemCode, "FG item code"),
    required(data.fgItemName, "FG item name"),
    required(data.fgLotCode, "FG lot code"),
    required(data.consumeQuantity, "Consume quantity"),
    required(data.outputQuantity, "Output quantity"),
  ]);
  if (error) return error;

  // production code format
  const codeError =
    minLength(data.productionCode, 2, "Production code") ||
    maxLength(data.productionCode, 50, "Production code") ||
    noSpecialChars(data.productionCode, "Production code");
  if (codeError) return codeError;

  // fg lot code format
  const fgLotError =
    minLength(data.fgLotCode, 2, "FG lot code") ||
    maxLength(data.fgLotCode, 50, "FG lot code") ||
    noSpecialChars(data.fgLotCode, "FG lot code");
  if (fgLotError) return fgLotError;

  // fg item code format
  const fgItemError =
    minLength(data.fgItemCode, 2, "FG item code") ||
    maxLength(data.fgItemCode, 50, "FG item code");
  if (fgItemError) return fgItemError;

  // consume quantity
  const consumeError =
    isNumber(data.consumeQuantity, "Consume quantity") ||
    positiveNumber(data.consumeQuantity, "Consume quantity");
  if (consumeError) return consumeError;

  // output quantity
  const outputError =
    isNumber(data.outputQuantity, "Output quantity") ||
    positiveNumber(data.outputQuantity, "Output quantity");
  if (outputError) return outputError;

  // output không được lớn hơn consume quá nhiều (sanity check)
  if (Number(data.outputQuantity) > Number(data.consumeQuantity) * 10) {
    return "Output quantity seems too high compared to consume quantity";
  }

  // note length
  if (data.note) {
    const noteError = maxLength(data.note, 500, "Note");
    if (noteError) return noteError;
  }

  return null;
}

module.exports = {
  validateCreateProduction,
};