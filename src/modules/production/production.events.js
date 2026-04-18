function logEvent(type, payload) {
  console.log("[PRODUCTION EVENT]", type, payload);
}

module.exports = {
  logEvent,
};