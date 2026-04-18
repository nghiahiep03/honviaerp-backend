const service = require("./farm.service");
const {
  validateCreateFarm,
  validateUpdateFarm,
} = require("./farm.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getPath(url) {
  return url.split("?")[0];
}

function getId(url) {
  const path = getPath(url);
  const segments = path.split("/").filter(Boolean);

  if (segments.length !== 2 || segments[0] !== "farms") {
    return null;
  }

  return segments[1];
}

async function farmController(req, res) {
  try {
    const path = getPath(req.url);

    if (req.method === "GET" && path === "/farms") {
      requireAuth(req);

      const data = await service.getAllFarms();
      return success(res, data, "Farms fetched");
    }

    if (req.method === "GET" && path.startsWith("/farms/")) {
      requireAuth(req);

      const id = getId(req.url);
      if (!id) {
        return fail(res, "Invalid farm id", HTTP_STATUS.BAD_REQUEST);
      }

      const data = await service.getFarmById(id);
      return success(res, data, "Farm fetched");
    }

    if (req.method === "POST" && path === "/farms") {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const body = await parseJsonBody(req);
      const error = validateCreateFarm(body);

      if (error) {
        return fail(res, error, HTTP_STATUS.BAD_REQUEST);
      }

      const data = await service.createFarm(body);
      return created(res, data, "Farm created");
    }

    if (req.method === "PUT" && path.startsWith("/farms/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      if (!id) {
        return fail(res, "Invalid farm id", HTTP_STATUS.BAD_REQUEST);
      }

      const body = await parseJsonBody(req);
      const error = validateUpdateFarm(body);

      if (error) {
        return fail(res, error, HTTP_STATUS.BAD_REQUEST);
      }

      const data = await service.updateFarm(id, body);
      return success(res, data, "Farm updated");
    }

    if (req.method === "DELETE" && path.startsWith("/farms/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      if (!id) {
        return fail(res, "Invalid farm id", HTTP_STATUS.BAD_REQUEST);
      }

      await service.deleteFarm(id);

      return success(res, null, "Farm deleted");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(
      res,
      error.message || "Internal server error",
      error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }
}

module.exports = farmController;