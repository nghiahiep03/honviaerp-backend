const HTTP_STATUS = require("./http-status");
const { AppError } = require("./app-errors");

function normalizeError(error) {
  if (error instanceof AppError) {
    return {
      statusCode: error.statusCode,
      message: error.message,
      details: error.details || null,
    };
  }

  // lỗi không xác định — log stack trace
  if (process.env.NODE_ENV !== "test") {
    const logger = require("../config/logger");
    logger.error("Unhandled error", {
      message: error?.message,
      stack: error?.stack,
    });
  }

  return {
    statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    message:
      process.env.NODE_ENV === "production"
        ? "Internal server error"
        : error?.message || "Internal server error",
    details: null,
  };
}

module.exports = {
  normalizeError,
};