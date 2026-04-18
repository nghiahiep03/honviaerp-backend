function nowIso() {
  return new Date().toISOString();
}

function toIsoDate(value) {
  return new Date(value).toISOString();
}

function formatDate(value, locale = "vi-VN") {
  return new Date(value).toLocaleDateString(locale);
}

function formatDateTime(value, locale = "vi-VN") {
  return new Date(value).toLocaleString(locale);
}

module.exports = {
  nowIso,
  toIsoDate,
  formatDate,
  formatDateTime,
};