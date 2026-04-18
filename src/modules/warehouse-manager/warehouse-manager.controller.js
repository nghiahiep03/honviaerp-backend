const service = require("./warehouse-manager.service");
const {
  validateCreateStock,
  validateUpdateStock,
} = require("./warehouse-manager.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getId(url) {
  return url.split("/")[2] || null;
}

async function warehouseManagerController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/stocks") {
      requireAuth(req);

      const data = await service.getAllStocks();
      return success(res, data, "Stocks fetched");
    }

    if (req.method === "GET" && req.url.startsWith("/stocks/")) {
      requireAuth(req);

      const id = getId(req.url);
      const data = await service.getStockById(id);
      return success(res, data, "Stock item fetched");
    }

    if (req.method === "POST" && req.url === "/stocks") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const body = await parseJsonBody(req);
      const error = validateCreateStock(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.createStock(body);
      return created(res, data, "Stock item created");
    }

    if (req.method === "PUT" && req.url.startsWith("/stocks/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      const body = await parseJsonBody(req);
      const error = validateUpdateStock(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.updateStock(id, body);
      return success(res, data, "Stock item updated");
    }

    if (req.method === "DELETE" && req.url.startsWith("/stocks/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      await service.deleteStock(id);

      return success(res, null, "Stock item deleted");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(
      res,
      error.message,
      error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }
}

module.exports = warehouseManagerController;