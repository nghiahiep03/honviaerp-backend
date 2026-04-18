const service = require("./raw-area.service");
const {
  validateCreateRawArea,
  validateUpdateRawArea,
} = require("./raw-area.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getId(url) {
  return url.split("/")[2] || null;
}

async function rawAreaController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/raw-areas") {
      requireAuth(req);

      const data = await service.getAllRawAreas();
      return success(res, data, "Raw materials fetched");
    }

    if (req.method === "GET" && req.url.startsWith("/raw-areas/")) {
      requireAuth(req);

      const id = getId(req.url);
      const data = await service.getRawAreaById(id);
      return success(res, data, "Raw material fetched");
    }

    if (req.method === "POST" && req.url === "/raw-areas") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const body = await parseJsonBody(req);
      const error = validateCreateRawArea(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.createRawArea(body);
      return created(res, data, "Raw material created");
    }

    if (req.method === "PUT" && req.url.startsWith("/raw-areas/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      const body = await parseJsonBody(req);
      const error = validateUpdateRawArea(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.updateRawArea(id, body);
      return success(res, data, "Raw material updated");
    }

    if (req.method === "DELETE" && req.url.startsWith("/raw-areas/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      await service.deleteRawArea(id);

      return success(res, null, "Raw material deleted");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(res, error.message, error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
}

module.exports = rawAreaController;