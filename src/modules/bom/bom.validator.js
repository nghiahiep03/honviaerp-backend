const { required, validateFields, minLength } = require("../../core/validator");

function validateBomItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return "BOM items must be a non-empty array";
  }

  for (const item of items) {
    const error = validateFields([
      required(item.materialCode, "Material code"),
      required(item.materialName, "Material name"),
      required(item.quantity, "Quantity"),
      required(item.unit, "Unit"),
    ]);

    if (error) return error;

    if (Number(item.quantity) <= 0) {
      return "Item quantity must be greater than 0";
    }

    if (item.lossRate !== undefined && Number(item.lossRate) < 0) {
      return "Loss rate must be greater than or equal to 0";
    }
  }

  return null;
}

function validateCreateBom(data = {}) {
  const error = validateFields([
    required(data.bomCode, "BOM code"),
    required(data.productCode, "Product code"),
    required(data.productName, "Product name"),
    required(data.version, "Version"),
  ]);

  if (error) return error;

  const bomCodeError = minLength(data.bomCode, 2, "BOM code");
  if (bomCodeError) return bomCodeError;

  const productCodeError = minLength(data.productCode, 2, "Product code");
  if (productCodeError) return productCodeError;

  return validateBomItems(data.items);
}

function validateUpdateBom(data = {}) {
  if (data.bomCode) {
    const bomCodeError = minLength(data.bomCode, 2, "BOM code");
    if (bomCodeError) return bomCodeError;
  }

  if (data.productCode) {
    const productCodeError = minLength(data.productCode, 2, "Product code");
    if (productCodeError) return productCodeError;
  }

  if (data.items !== undefined) {
    return validateBomItems(data.items);
  }

  return null;
}

module.exports = {
  validateCreateBom,
  validateUpdateBom,
};