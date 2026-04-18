const eventBus = require("./event-bus");
const logger = require("../../core/logger");

function publishEvent(eventType, payload = {}) {
  logger.info("Publishing event", {
    eventType,
    payload,
  });

  eventBus.emit(eventType, payload);
}

module.exports = {
  publishEvent,
};