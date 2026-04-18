const service = require("./inventory-transaction.service");
const {
  validateCreateTransaction,
} = require("./inventory-transaction.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getId(url) {
  return url.split("/")[2] || null;
}

async function controller(req, res) {
  try {
    if (req.method === "GET" && req.url === "/inventory-transactions") {
      requireAuth(req);

      const data = await service.getAllTransactions();
      return success(res, data, "Transactions fetched");
    }

    if (req.method === "GET" && req.url.startsWith("/inventory-transactions/")) {
      requireAuth(req);

      const id = getId(req.url);
      const data = await service.getTransactionById(id);
      return success(res, data, "Transaction fetched");
    }

    if (req.method === "POST" && req.url === "/inventory-transactions") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const body = await parseJsonBody(req);
      const error = validateCreateTransaction(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.createTransaction(body);
      return created(res, data, "Transaction created");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(res, error.message, error.statusCode || 500);
  }
}

module.exports = controller;