const {
  required,
  isEmail,
  validateFields,
  minLength,
} = require("../../core/validator");

function validateCreateUser(data = {}) {
  const error = validateFields([
    required(data.name, "Name"),
    required(data.email, "Email"),
  ]);

  if (error) return error;

  if (!isEmail(data.email)) {
    return "Email invalid";
  }

  if (data.role) {
    const roleError = minLength(data.role, 3, "Role");
    if (roleError) return roleError;
  }

  return null;
}

function validateUpdateUser(data = {}) {
  if (data.email && !isEmail(data.email)) {
    return "Email invalid";
  }

  if (data.role) {
    const roleError = minLength(data.role, 3, "Role");
    if (roleError) return roleError;
  }

  return null;
}

module.exports = {
  validateCreateUser,
  validateUpdateUser,
};