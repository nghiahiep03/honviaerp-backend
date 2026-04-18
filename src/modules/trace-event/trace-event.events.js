function logEvent(type, payload) {
  console.log("[TRACE EVENT]", type, payload);
}

module.exports = {
  logEvent,
};