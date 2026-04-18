const HTTP_STATUS = require("./http-status");

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
  });

  res.end(JSON.stringify(payload));
}

function success(res, data = null, message = "Success", statusCode = HTTP_STATUS.OK) {
  return sendJson(res, statusCode, {
    success: true,
    message,
    data,
  });
}

function created(res, data = null, message = "Created successfully") {
  return sendJson(res, HTTP_STATUS.CREATED, {
    success: true,
    message,
    data,
  });
}

function fail(res, message = "Bad request", statusCode = HTTP_STATUS.BAD_REQUEST, details = null) {
  return sendJson(res, statusCode, {
    success: false,
    message,
    details,
  });
}

function notFound(res, message = "Route not found") {
  return fail(res, message, HTTP_STATUS.NOT_FOUND);
}

function unauthorized(res, message = "Unauthorized") {
  return fail(res, message, HTTP_STATUS.UNAUTHORIZED);
}

function forbidden(res, message = "Forbidden") {
  return fail(res, message, HTTP_STATUS.FORBIDDEN);
}

function conflict(res, message = "Conflict") {
  return fail(res, message, HTTP_STATUS.CONFLICT);
}

function serverError(res, message = "Internal server error", details = null) {
  return fail(res, message, HTTP_STATUS.INTERNAL_SERVER_ERROR, details);
}

/**
 * Tự động map từ AppError sang response đúng
 */
function fromError(res, error) {
  const { normalizeError } = require("./errors");
  const normalized = normalizeError(error);
  return fail(res, normalized.message, normalized.statusCode, normalized.details);
}

module.exports = {
  sendJson,
  success,
  created,
  fail,
  notFound,
  unauthorized,
  forbidden,
  conflict,
  serverError,
  fromError,
};