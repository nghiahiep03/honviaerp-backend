const { required, validateFields, minLength } = require("../../core/validator");

const ALLOWED_LINK_TYPES = ["production", "split", "merge", "repack"];

function validateEnum(value, allowedValues, fieldName) {
  if (value === undefined || value === null || value === "") return null;

  if (!allowedValues.includes(value)) {
    return `${fieldName} is invalid`;
  }

  return null;
}

function validateCreateLotLink(data = {}) {
  const error = validateFields([
    required(data.parentLotCode, "Parent lot code"),
    required(data.childLotCode, "Child lot code"),
    required(data.linkType, "Link type"),
  ]);

  if (error) return error;

  const parentError = minLength(data.parentLotCode, 2, "Parent lot code");
  if (parentError) return parentError;

  const childError = minLength(data.childLotCode, 2, "Child lot code");
  if (childError) return childError;

  const typeError = validateEnum(data.linkType, ALLOWED_LINK_TYPES, "Link type");
  if (typeError) return typeError;

  if (
    data.consumeQuantity !== undefined &&
    Number.isNaN(Number(data.consumeQuantity))
  ) {
    return "Consume quantity must be a number";
  }

  if (
    data.outputQuantity !== undefined &&
    Number.isNaN(Number(data.outputQuantity))
  ) {
    return "Output quantity must be a number";
  }

  return null;
}

module.exports = {
  validateCreateLotLink,
};