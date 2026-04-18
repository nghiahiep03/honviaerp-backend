const {
  required,
  validateFields,
  minLength,
  maxLength,
  isNumber,
  positiveNumber,
  isISODate,
  isEnum,
  noSpecialChars,
} = require("../../core/validator");

const ALLOWED_STATUS = ["available", "reserved", "consumed", "closed"];

function validateCreateRawLot(data = {}) {
  // required fields
  const error = validateFields([
    required(data.rawLotCode, "Raw lot code"),
    required(data.farmId, "Farm ID"),
    required(data.species, "Species"),
    required(data.harvestDate, "Harvest date"),
    required(data.quantity, "Quantity"),
  ]);
  if (error) return error;

  // raw lot code format
  const codeError =
    minLength(data.rawLotCode, 2, "Raw lot code") ||
    maxLength(data.rawLotCode, 50, "Raw lot code") ||
    noSpecialChars(data.rawLotCode, "Raw lot code");
  if (codeError) return codeError;

  // species
  const speciesError = maxLength(data.species, 200, "Species");
  if (speciesError) return speciesError;

  // harvest date
  const dateError = isISODate(data.harvestDate, "Harvest date");
  if (dateError) return dateError;

  // harvest date không được trong tương lai
  if (new Date(data.harvestDate) > new Date()) {
    return "Harvest date cannot be in the future";
  }

  // quantity — phải > 0
  const quantityError =
    isNumber(data.quantity, "Quantity") ||
    positiveNumber(data.quantity, "Quantity");
  if (quantityError) return quantityError;

  // unit
  if (data.unit) {
    const unitError = maxLength(data.unit, 20, "Unit");
    if (unitError) return unitError;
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

function validateUpdateRawLot(data = {}) {
  if (data.rawLotCode) {
    const codeError =
      minLength(data.rawLotCode, 2, "Raw lot code") ||
      maxLength(data.rawLotCode, 50, "Raw lot code") ||
      noSpecialChars(data.rawLotCode, "Raw lot code");
    if (codeError) return codeError;
  }

  if (data.harvestDate) {
    const dateError = isISODate(data.harvestDate, "Harvest date");
    if (dateError) return dateError;

    if (new Date(data.harvestDate) > new Date()) {
      return "Harvest date cannot be in the future";
    }
  }

  if (data.quantity !== undefined) {
    const quantityError =
      isNumber(data.quantity, "Quantity") ||
      positiveNumber(data.quantity, "Quantity");
    if (quantityError) return quantityError;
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
  validateCreateRawLot,
  validateUpdateRawLot,
};