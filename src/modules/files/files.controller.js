const service = require("./files.service");
const {
  validateCreateFile,
  validateUpdateFile,
} = require("./files.validator");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const { requireAuth } = require("../../middleware/auth.middleware");
const { requireRoles } = require("../../middleware/permission.middleware");
const { success, created, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getId(url) {
  return url.split("/")[2] || null;
}

async function filesController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/files") {
      requireAuth(req);

      const data = await service.getAllFiles();
      return success(res, data, "Files fetched");
    }

    if (req.method === "GET" && req.url.startsWith("/files/")) {
      requireAuth(req);

      const id = getId(req.url);
      const data = await service.getFileById(id);
      return success(res, data, "File fetched");
    }

    if (req.method === "POST" && req.url === "/files") {
      const user = requireAuth(req);
      requireRoles(req, ["admin"]);

      const body = await parseJsonBody(req);
      const error = validateCreateFile(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.createFile({
        ...body,
        uploadedBy: body.uploadedBy || user.name || "system",
      });

      return created(res, data, "File created");
    }

    if (req.method === "PUT" && req.url.startsWith("/files/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      const body = await parseJsonBody(req);
      const error = validateUpdateFile(body);

      if (error) return fail(res, error, HTTP_STATUS.BAD_REQUEST);

      const data = await service.updateFile(id, body);
      return success(res, data, "File updated");
    }

    if (req.method === "DELETE" && req.url.startsWith("/files/")) {
      requireAuth(req);
      requireRoles(req, ["admin"]);

      const id = getId(req.url);
      await service.deleteFile(id);

      return success(res, null, "File deleted");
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

module.exports = filesController;