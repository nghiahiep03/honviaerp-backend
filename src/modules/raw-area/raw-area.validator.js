const { required, validateFields, minLength } = require("../../core/validator");

function validateCreateRawArea(data = {}) {
  const error = validateFields([
    required(data.materialCode, "Material code"),
    required(data.materialName, "Material name"),
    required(data.unit, "Unit"),
  ]);

  if (error) return error;

  const materialCodeError = minLength(data.materialCode, 2, "Material code");
  if (materialCodeError) return materialCodeError;

  const materialNameError = minLength(data.materialName, 2, "Material name");
  if (materialNameError) return materialNameError;

  return null;
}

function validateUpdateRawArea(data = {}) {
  if (data.materialCode) {
    const materialCodeError = minLength(data.materialCode, 2, "Material code");
    if (materialCodeError) return materialCodeError;
  }

  if (data.materialName) {
    const materialNameError = minLength(data.materialName, 2, "Material name");
    if (materialNameError) return materialNameError;
  }

  return null;
}

module.exports = {
  validateCreateRawArea,
  validateUpdateRawArea,
};