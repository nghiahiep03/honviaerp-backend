const service = require("./bom.service");
const {
  validateCreateBom,
  validateUpdateBom,
} = require("./bom.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getId(url) {
  return url.split("/")[2] || null;
}

async function bomController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/boms") {
      requireAuth(req);

      const data = await service.getAllBoms();
      return success(res, data, "BOMs fetched");
    }

    if (req.method === "GET" && req.url.startsWith("/boms/")) {
      requireAuth(req);

      const id = getId(req.url);
      const data = await service.getBomById(id);
      return success(res, data, "BOM fetched");
    }

    if (req.method === "POST" && req.url === "/boms") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const body = await parseJsonBody(req);
      const error = validateCreateBom(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.createBom(body);
      return created(res, data, "BOM created");
    }

    if (req.method === "PUT" && req.url.startsWith("/boms/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      const body = await parseJsonBody(req);
      const error = validateUpdateBom(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.updateBom(id, body);
      return success(res, data, "BOM updated");
    }

    if (req.method === "DELETE" && req.url.startsWith("/boms/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      await service.deleteBom(id);

      return success(res, null, "BOM deleted");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(res, error.message, error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
}

module.exports = bomController;