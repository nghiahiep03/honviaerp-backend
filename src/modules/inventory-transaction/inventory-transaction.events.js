function logEvent(type, payload) {
  console.log("[INVENTORY TRANSACTION EVENT]", type, payload);
}

module.exports = {
  logEvent,
};