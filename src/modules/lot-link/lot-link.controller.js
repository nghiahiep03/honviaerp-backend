const service = require("./lot-link.service");
const { validateCreateLotLink } = require("./lot-link.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getId(url) {
  return url.split("/")[2] || null;
}

async function lotLinkController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/lot-links") {
      requireAuth(req);

      const data = await service.getAllLotLinks();
      return success(res, data, "Lot links fetched");
    }

    if (req.method === "GET" && req.url.startsWith("/lot-links/")) {
      requireAuth(req);

      const id = getId(req.url);
      const data = await service.getLotLinkById(id);
      return success(res, data, "Lot link fetched");
    }

    if (req.method === "POST" && req.url === "/lot-links") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const body = await parseJsonBody(req);
      const error = validateCreateLotLink(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.createLotLink(body);
      return created(res, data, "Lot link created");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(res, error.message, error.statusCode || 500);
  }
}

module.exports = lotLinkController;