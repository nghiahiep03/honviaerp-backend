function logEvent(type, payload) {
  console.log("[RAW LOT EVENT]", type, payload);
}

module.exports = {
  logEvent,
};