function formatNumber(value, locale = "vi-VN") {
  return Number(value || 0).toLocaleString(locale);
}

function formatCurrency(value, currency = "VND", locale = "vi-VN") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(Number(value || 0));
}

function upperCase(value = "") {
  return String(value).toUpperCase();
}

function lowerCase(value = "") {
  return String(value).toLowerCase();
}

module.exports = {
  formatNumber,
  formatCurrency,
  upperCase,
  lowerCase,
};