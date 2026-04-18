const service = require("./dashboard.service");
const { requireAuth } = require("../../middleware/auth.middleware");
const { success, fail } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

async function dashboardController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/dashboard") {
      requireAuth(req);

      const data = await service.getSummary();
      return success(res, data, "Dashboard fetched successfully");
    }

    return false;
  } catch (error) {
    return fail(
      res,
      error.message,
      error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }
}

module.exports = dashboardController;