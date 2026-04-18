function generateQrPayload(data = {}) {
  return JSON.stringify(data);
}

function generateQrText(prefix, id) {
  return `${prefix || "QR"}:${id}`;
}

module.exports = {
  generateQrPayload,
  generateQrText,
};