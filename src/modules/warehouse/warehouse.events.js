function logEvent(type, payload) {
  console.log("[WAREHOUSE EVENT]", type, payload);
}

module.exports = {
  logEvent,
};