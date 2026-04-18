function logFarmEvent(type, payload) {
  console.log("[FARM EVENT]", type, payload);
}

module.exports = {
  logFarmEvent,
};