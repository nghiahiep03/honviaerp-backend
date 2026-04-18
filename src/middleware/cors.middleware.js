const env = require("../config/env");

const CORS_ORIGIN = env.cors.origin || "*";
const CORS_CREDENTIALS = env.cors.credentials || true;

function corsMiddleware(req, res) {
  // set CORS headers
  res.setHeader("Access-Control-Allow-Origin", CORS_ORIGIN);
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, X-Requested-With"
  );
  res.setHeader(
    "Access-Control-Allow-Credentials",
    String(CORS_CREDENTIALS)
  );
  res.setHeader("Access-Control-Max-Age", "86400"); // 24h preflight cache

  // handle preflight OPTIONS request
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return true; // đã handle
  }

  return false; // chưa handle, tiếp tục
}

module.exports = corsMiddleware;