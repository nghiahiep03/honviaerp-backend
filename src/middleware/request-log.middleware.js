const { logRequest } = require("../config/logger");

async function requestLogMiddleware(req, res) {
  const start = Date.now();

  // hook vào res.end để biết khi response xong
  const originalEnd = res.end.bind(res);

  res.end = function (...args) {
    const duration = Date.now() - start;
    logRequest(req, res, duration);
    return originalEnd(...args);
  };

  return false; // không handle request, chỉ log
}

module.exports = requestLogMiddleware;