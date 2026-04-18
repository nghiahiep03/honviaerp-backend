const service = require("./warehouse.service");
const {
  validateCreateWarehouse,
  validateUpdateWarehouse,
} = require("./warehouse.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getId(url) {
  return url.split("/")[2] || null;
}

async function warehouseController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/warehouses") {
      requireAuth(req);

      const data = await service.getAllWarehouses();
      return success(res, data, "Warehouses fetched");
    }

    if (req.method === "GET" && req.url.startsWith("/warehouses/")) {
      requireAuth(req);

      const id = getId(req.url);
      const data = await service.getWarehouseById(id);
      return success(res, data, "Warehouse fetched");
    }

    if (req.method === "POST" && req.url === "/warehouses") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const body = await parseJsonBody(req);
      const error = validateCreateWarehouse(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.createWarehouse(body);
      return created(res, data, "Warehouse created");
    }

    if (req.method === "PUT" && req.url.startsWith("/warehouses/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      const body = await parseJsonBody(req);
      const error = validateUpdateWarehouse(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.updateWarehouse(id, body);
      return success(res, data, "Warehouse updated");
    }

    if (req.method === "DELETE" && req.url.startsWith("/warehouses/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      await service.deleteWarehouse(id);

      return success(res, null, "Warehouse deleted");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(res, error.message, error.statusCode || 500);
  }
}

module.exports = warehouseController;