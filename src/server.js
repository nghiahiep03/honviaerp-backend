const { env } = require("./config");
const logger = require("./core/logger");
const server = require("./app");

const PORT = env.app.port;

server.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
});

// ─── GRACEFUL SHUTDOWN ───────────────────────────────────────────────────────

function shutdown(signal) {
  logger.info(`${signal} received — shutting down gracefully`);

  server.close((err) => {
    if (err) {
      logger.error("Error during shutdown", { error: err.message });
      process.exit(1);
    }

    logger.info("Server closed successfully");
    process.exit(0);
  });

  // force shutdown sau 10 giây nếu chưa xong
  setTimeout(() => {
    logger.error("Forced shutdown after timeout");
    process.exit(1);
  }, 10000);
}

process.on("SIGTERM", () => shutdown("SIGTERM")); // PM2 stop
process.on("SIGINT", () => shutdown("SIGINT"));   // Ctrl+C

process.on("uncaughtException", (error) => {
  logger.error("Uncaught exception", {
    message: error.message,
    stack: error.stack,
  });
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled rejection", {
    reason: reason?.message || reason,
  });
  process.exit(1);
});