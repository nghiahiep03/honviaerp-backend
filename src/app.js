const http = require("http");

const { env } = require("./config");
const logger = require("./core/logger");
const appRouter = require("./core/router");
const { notFound, serverError, success } = require("./core/response");
const { normalizeError } = require("./core/errors");
const requestLogMiddleware = require("./middleware/request-log.middleware");
const corsMiddleware = require("./middleware/cors.middleware");
const securityMiddleware = require("./middleware/security.middleware");
const { defaultRateLimiter } = require("./middleware/rate-limit.middleware");

async function requestHandler(req, res) {
  // 1. security headers
  securityMiddleware(req, res);

  // 2. CORS
  const corsDone = corsMiddleware(req, res);
  if (corsDone) return;

  // 3. rate limiting
  const rateLimited = defaultRateLimiter(req, res);
  if (rateLimited) return;

  // 4. request log
  await requestLogMiddleware(req, res);

  try {
    if (req.method === "GET" && req.url === "/health") {
      return success(
        res,
        {
          status: "ok",
          app: env.app.name,
          env: env.app.env,
        },
        "Health check success"
      );
    }

    if (req.method === "GET" && req.url === "/config") {
      return success(
        res,
        {
          appName: env.app.name,
          awsRegion: env.aws.region,
        },
        "Config loaded"
      );
    }

    const handled = await appRouter(req, res);
    if (handled) return;

    return notFound(res, "Route not found");
  } catch (error) {
    const normalized = normalizeError(error);

    logger.error("Server error", {
      message: normalized.message,
      details: normalized.details,
    });

    return serverError(res, normalized.message, normalized.details);
  }
}

const server = http.createServer(requestHandler);

module.exports = server;