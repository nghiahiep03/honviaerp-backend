function securityMiddleware(req, res) {
  // chống clickjacking
  res.setHeader("X-Frame-Options", "DENY");

  // chống MIME sniffing
  res.setHeader("X-Content-Type-Options", "nosniff");

  // XSS protection
  res.setHeader("X-XSS-Protection", "1; mode=block");

  // chỉ cho phép HTTPS (bật khi production)
  if (process.env.NODE_ENV === "production") {
    res.setHeader(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains"
    );
  }

  // ẩn thông tin server
  res.removeHeader("X-Powered-By");

  // giới hạn thông tin referrer
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

  // Content Security Policy cơ bản
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; frame-ancestors 'none'"
  );

  return false; // không handle, tiếp tục
}

module.exports = securityMiddleware;