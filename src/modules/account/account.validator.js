const { required, isEmail, validateFields, minLength } = require("../../core/validator");

function validateCreateAccount(data = {}) {
  const error = validateFields([
    required(data.name, "Name"),
    required(data.email, "Email"),
    required(data.password, "Password"),
    required(data.role, "Role"),
  ]);

  if (error) return error;

  if (!isEmail(data.email)) {
    return "Email invalid";
  }

  const passwordError = minLength(data.password, 6, "Password");
  if (passwordError) return passwordError;

  return null;
}

function validateUpdateAccount(data = {}) {
  if (data.email && !isEmail(data.email)) {
    return "Email invalid";
  }

  if (data.password) {
    const passwordError = minLength(data.password, 6, "Password");
    if (passwordError) return passwordError;
  }

  return null;
}

module.exports = {
  validateCreateAccount,
  validateUpdateAccount,
};