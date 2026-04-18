function logEvent(type, payload) {
  console.log("[INVENTORY EVENT]", type, payload);
}

module.exports = {
  logEvent,
};