const service = require("./raw-lot.service");
const {
  validateCreateRawLot,
  validateUpdateRawLot,
} = require("./raw-lot.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getId(url) {
  return url.split("/")[2] || null;
}

async function rawLotController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/raw-lots") {
      requireAuth(req);

      const data = await service.getAllRawLots();
      return success(res, data, "Raw lots fetched");
    }

    if (req.method === "GET" && req.url.startsWith("/raw-lots/")) {
      requireAuth(req);

      const id = getId(req.url);
      const data = await service.getRawLotById(id);
      return success(res, data, "Raw lot fetched");
    }

    if (req.method === "POST" && req.url === "/raw-lots") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const body = await parseJsonBody(req);
      const error = validateCreateRawLot(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.createRawLot(body);
      return created(res, data, "Raw lot created");
    }

    if (req.method === "PUT" && req.url.startsWith("/raw-lots/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      const body = await parseJsonBody(req);
      const error = validateUpdateRawLot(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.updateRawLot(id, body);
      return success(res, data, "Raw lot updated");
    }

    if (req.method === "DELETE" && req.url.startsWith("/raw-lots/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      await service.deleteRawLot(id);

      return success(res, null, "Raw lot deleted");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(res, error.message, error.statusCode || 500);
  }
}

module.exports = rawLotController;