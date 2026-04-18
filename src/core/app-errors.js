const HTTP_STATUS = require("./http-status");

class AppError extends Error {
  constructor(message, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR, details = null) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

class BadRequestError extends AppError {
  constructor(message = "Bad request", details = null) {
    super(message, HTTP_STATUS.BAD_REQUEST, details);
  }
}

class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized", details = null) {
    super(message, HTTP_STATUS.UNAUTHORIZED, details);
  }
}

class ForbiddenError extends AppError {
  constructor(message = "Forbidden", details = null) {
    super(message, HTTP_STATUS.FORBIDDEN, details);
  }
}

class NotFoundError extends AppError {
  constructor(message = "Resource not found", details = null) {
    super(message, HTTP_STATUS.NOT_FOUND, details);
  }
}

class ConflictError extends AppError {
  constructor(message = "Conflict", details = null) {
    super(message, HTTP_STATUS.CONFLICT, details);
  }
}

class ValidationError extends AppError {
  constructor(message = "Validation failed", details = null) {
    super(message, HTTP_STATUS.UNPROCESSABLE_ENTITY, details);
  }
}

module.exports = {
  AppError,
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ConflictError,
  ValidationError,
};