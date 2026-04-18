const service = require("./production.service");
const { validateCreateProduction } = require("./production.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getId(url) {
  return url.split("/")[2] || null;
}

async function productionController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/productions") {
      requireAuth(req);

      const data = await service.getAllProductions();
      return success(res, data, "Productions fetched");
    }

    if (req.method === "GET" && req.url.startsWith("/productions/")) {
      requireAuth(req);

      const id = getId(req.url);
      const data = await service.getProductionById(id);
      return success(res, data, "Production fetched");
    }

    if (req.method === "POST" && req.url === "/productions") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const body = await parseJsonBody(req);
      const error = validateCreateProduction(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.createProduction(body);
      return created(res, data, "Production created");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(res, error.message, error.statusCode || 500);
  }
}

module.exports = productionController;