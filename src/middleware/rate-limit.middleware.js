const { fail } = require("../core/response");
const HTTP_STATUS = require("../core/http-status");

// lưu trữ in-memory: { ip: { count, resetAt } }
const store = new Map();

const DEFAULT_OPTIONS = {
  windowMs: 60 * 1000, // 1 phút
  max: 100,            // tối đa 100 request/phút
  message: "Too many requests, please try again later",
};

// cleanup store mỗi 5 phút để tránh memory leak
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of store.entries()) {
    if (value.resetAt < now) {
      store.delete(key);
    }
  }
}, 5 * 60 * 1000);

function createRateLimiter(options = {}) {
  const { windowMs, max, message } = { ...DEFAULT_OPTIONS, ...options };

  return function rateLimiter(req, res) {
    const ip =
      req.headers["x-forwarded-for"] ||
      req.socket?.remoteAddress ||
      "unknown";

    const now = Date.now();
    const record = store.get(ip);

    if (!record || record.resetAt < now) {
      store.set(ip, { count: 1, resetAt: now + windowMs });
      return false;
    }

    record.count += 1;

    // set headers thông tin rate limit
    res.setHeader("X-RateLimit-Limit", max);
    res.setHeader("X-RateLimit-Remaining", Math.max(0, max - record.count));
    res.setHeader("X-RateLimit-Reset", Math.ceil(record.resetAt / 1000));

    if (record.count > max) {
      fail(res, message, HTTP_STATUS.TOO_MANY_REQUESTS);
      return true; // đã handle
    }

    return false;
  };
}

// rate limiter mặc định
const defaultRateLimiter = createRateLimiter();

// rate limiter nghiêm hơn cho auth endpoints
const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 phút
  max: 10,                   // tối đa 10 lần login/15 phút
  message: "Too many login attempts, please try again later",
});

module.exports = {
  createRateLimiter,
  defaultRateLimiter,
  authRateLimiter,
};