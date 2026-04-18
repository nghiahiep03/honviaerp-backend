const {
  required,
  isEmail,
  validateFields,
  minLength,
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

  const passwordError = minLength(data.password, 6, "Password");
  if (passwordError) return passwordError;

  return null;
}

module.exports = {
  validateLogin,
};