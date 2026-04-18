const service = require("./inventory.service");
const {
  validateCreateInventory,
  validateUpdateInventory,
} = require("./inventory.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getId(url) {
  return url.split("/")[2] || null;
}

async function inventoryController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/inventories") {
      requireAuth(req);

      const data = await service.getAllInventories();
      return success(res, data, "Inventories fetched");
    }

    if (req.method === "GET" && req.url.startsWith("/inventories/")) {
      requireAuth(req);

      const id = getId(req.url);
      const data = await service.getInventoryById(id);
      return success(res, data, "Inventory fetched");
    }

    if (req.method === "POST" && req.url === "/inventories") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const body = await parseJsonBody(req);
      const error = validateCreateInventory(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.createInventory(body);
      return created(res, data, "Inventory created");
    }

    if (req.method === "PUT" && req.url.startsWith("/inventories/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      const body = await parseJsonBody(req);
      const error = validateUpdateInventory(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.updateInventory(id, body);
      return success(res, data, "Inventory updated");
    }

    if (req.method === "DELETE" && req.url.startsWith("/inventories/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      await service.deleteInventory(id);

      return success(res, null, "Inventory deleted");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(res, error.message, error.statusCode || 500);
  }
}

module.exports = inventoryController;