const { normalizeError } = require("../core/errors");
const { fail } = require("../core/response");
const logger = require("../core/logger");

function handleError(res, error) {
  const normalized = normalizeError(error);

  logger.error("Request error", {
    message: normalized.message,
    details: normalized.details,
  });

  return fail(
    res,
    normalized.message,
    normalized.statusCode,
    normalized.details
  );
}

module.exports = {
  handleError,
};