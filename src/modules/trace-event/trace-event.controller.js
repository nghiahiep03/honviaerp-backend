const service = require("./trace-event.service");
const { validateCreateTraceEvent } = require("./trace-event.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getId(url) {
  return url.split("/")[2] || null;
}

async function traceEventController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/trace-events") {
      requireAuth(req);

      const data = await service.getAllTraceEvents();
      return success(res, data, "Trace events fetched");
    }

    if (req.method === "GET" && req.url.startsWith("/trace-events/")) {
      requireAuth(req);

      const id = getId(req.url);
      const data = await service.getTraceEventById(id);
      return success(res, data, "Trace event fetched");
    }

    if (req.method === "POST" && req.url === "/trace-events") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const body = await parseJsonBody(req);
      const error = validateCreateTraceEvent(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.createTraceEvent(body);
      return created(res, data, "Trace event created");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(res, error.message, error.statusCode || 500);
  }
}

module.exports = traceEventController;