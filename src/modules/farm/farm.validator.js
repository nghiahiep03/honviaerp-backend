const { required, validateFields, minLength } = require("../../core/validator");

function validateCreateFarm(data = {}) {
  const error = validateFields([
    required(data.farmCode, "Farm code"),
    required(data.farmName, "Farm name"),
    required(data.location, "Location"),
  ]);

  if (error) return error;

  const farmCodeError = minLength(data.farmCode, 2, "Farm code");
  if (farmCodeError) return farmCodeError;

  const farmNameError = minLength(data.farmName, 2, "Farm name");
  if (farmNameError) return farmNameError;

  return null;
}

function validateUpdateFarm(data = {}) {
  if (data.farmCode) {
    const farmCodeError = minLength(data.farmCode, 2, "Farm code");
    if (farmCodeError) return farmCodeError;
  }

  if (data.farmName) {
    const farmNameError = minLength(data.farmName, 2, "Farm name");
    if (farmNameError) return farmNameError;
  }

  return null;
}

module.exports = {
  validateCreateFarm,
  validateUpdateFarm,
};