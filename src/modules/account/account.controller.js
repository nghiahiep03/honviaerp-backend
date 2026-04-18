const accountService = require("./account.service");
const {
  validateCreateAccount,
  validateUpdateAccount,
} = require("./account.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getIdFromUrl(url) {
  return url.split("/")[2] || null;
}

async function accountController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/accounts") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const accounts = await accountService.getAllAccounts();
      return success(res, accounts, "Accounts fetched successfully");
    }

    if (req.method === "GET" && req.url.startsWith("/accounts/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getIdFromUrl(req.url);
      const account = await accountService.getAccountById(id);
      return success(res, account, "Account fetched successfully");
    }

    if (req.method === "POST" && req.url === "/accounts") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const data = await parseJsonBody(req);
      const validationError = validateCreateAccount(data);

      if (validationError) {
        return fail(res, validationError, HTTP_STATUS.BAD_REQUEST);
      }

      const account = await accountService.createAccount(data);
      return created(res, account, "Account created successfully");
    }

    if (req.method === "PUT" && req.url.startsWith("/accounts/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getIdFromUrl(req.url);
      const data = await parseJsonBody(req);
      const validationError = validateUpdateAccount(data);

      if (validationError) {
        return fail(res, validationError, HTTP_STATUS.BAD_REQUEST);
      }

      const account = await accountService.updateAccount(id, data);
      return success(res, account, "Account updated successfully");
    }

    if (req.method === "DELETE" && req.url.startsWith("/accounts/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getIdFromUrl(req.url);
      await accountService.deleteAccount(id);

      return success(res, null, "Account deleted successfully");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(res, error.message, error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
}

module.exports = accountController;