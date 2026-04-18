const { randomUUID } = require("crypto");

function generateId(prefix = "") {
  const id = randomUUID();
  return prefix ? `${prefix}-${id}` : id;
}

function generateCode(prefix = "CODE", sequence = Date.now()) {
  return `${prefix}-${sequence}`;
}

module.exports = {
  generateId,
  generateCode,
};