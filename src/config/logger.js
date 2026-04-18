const winston = require("winston");
const env = require("./env");

const isProduction = env.app.env === "production";
const enableRequestLog = env.features.enableRequestLog;

const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.printf(({ level, message, timestamp, ...meta }) => {
    const metaText =
      Object.keys(meta).length > 0 ? ` ${JSON.stringify(meta)}` : "";
    return `[${timestamp}] ${level}: ${message}${metaText}`;
  })
);

const jsonFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.json()
);

const baseFormat = winston.format.combine(
  winston.format.timestamp(),
  isProduction ? jsonFormat : consoleFormat
);

// ─── APP LOGGER (general) ─────────────────────────────────────────────────────
const logger = winston.createLogger({
  level: env.app.logLevel || "info",
  format: baseFormat,
  transports: [
    new winston.transports.Console(),
    ...(isProduction
      ? [
          new winston.transports.File({ filename: "logs/error.log", level: "error" }),
          new winston.transports.File({ filename: "logs/app.log" }),
        ]
      : []),
  ],
});

// ─── REQUEST LOGGER ───────────────────────────────────────────────────────────
const requestLogger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console({
      silent: !enableRequestLog,
    }),
    ...(isProduction
      ? [new winston.transports.File({ filename: "logs/requests.log" })]
      : []),
  ],
});

// ─── AUDIT LOGGER ─────────────────────────────────────────────────────────────
const auditLogger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console({
      silent: !isProduction,
    }),
    ...(isProduction
      ? [new winston.transports.File({ filename: "logs/audit.log" })]
      : []),
  ],
});

/**
 * Log HTTP request
 */
function logRequest(req, res, durationMs) {
  requestLogger.info("HTTP Request", {
    method: req.method,
    url: req.url,
    status: res.statusCode,
    duration: `${durationMs}ms`,
    ip: req.headers["x-forwarded-for"] || req.socket?.remoteAddress,
    userAgent: req.headers["user-agent"],
    userId: req.user?.id || null,
  });
}

/**
 * Log audit trail — ai làm gì, lúc nào
 */
function logAudit({ userId, action, module, resourceId, data = {} }) {
  auditLogger.info("Audit", {
    userId,
    action,
    module,
    resourceId,
    data,
  });
}

/**
 * Log error với stack trace
 */
function logError(error, context = {}) {
  logger.error(error.message || "Unknown error", {
    stack: error.stack,
    statusCode: error.statusCode,
    ...context,
  });
}

module.exports = logger;
module.exports.requestLogger = requestLogger;
module.exports.auditLogger = auditLogger;
module.exports.logRequest = logRequest;
module.exports.logAudit = logAudit;
module.exports.logError = logError;