const authService = require("./auth.service");
const { validateLogin } = require("./auth.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { success, fail } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

async function authController(req, res) {
  try {
    if (req.method === "POST" && req.url === "/auth/login") {
      const data = await parseJsonBody(req);

      const validationError = validateLogin(data);
      if (validationError) {
        return fail(res, validationError, HTTP_STATUS.BAD_REQUEST);
      }

      const result = await authService.login(data);
      return success(res, result, "Login successful");
    }

    if (req.method === "GET" && req.url === "/auth/me") {
      requireAuth(req);
      const result = await authService.me(req.user.id);
      return success(res, result, "Current user fetched successfully");
    }

    return false;
  } catch (error) {
    return fail(
      res,
      error.message || "Internal server error",
      error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }
}

module.exports = authController;