function generateBarcodeText(prefix, code) {
  return `${prefix || "BAR"}-${code}`;
}

module.exports = {
  generateBarcodeText,
};