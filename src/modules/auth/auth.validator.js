const {
  required,
  isEmail,
  validateFields,
} = require("../../core/validator");

function validateLogin(data = {}) {
  const error = validateFields([
    required(data.email, "Email"),
    required(data.password, "Password"),
  ]);

  if (error) return error;

  if (!isEmail(data.email)) {
    return "Email invalid";
  }

  return null;
}

module.exports = {
  validateLogin,
};