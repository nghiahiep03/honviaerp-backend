const { required, validateFields, minLength } = require("../../core/validator");

function validateCreateFile(data = {}) {
  const error = validateFields([
    required(data.fileName, "File name"),
    required(data.fileType, "File type"),
  ]);

  if (error) return error;

  const nameError = minLength(data.fileName, 2, "File name");
  if (nameError) return nameError;

  return null;
}

function validateUpdateFile(data = {}) {
  if (data.fileName) {
    const nameError = minLength(data.fileName, 2, "File name");
    if (nameError) return nameError;
  }

  return null;
}

module.exports = {
  validateCreateFile,
  validateUpdateFile,
};