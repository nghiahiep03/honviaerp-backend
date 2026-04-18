const userService = require("./user.service");
const {
  validateCreateUser,
  validateUpdateUser,
} = require("./user.validation");
const { parseJsonBody } = require("../../middleware/validation.middleware");
const {
  success,
  created,
  fail,
  notFound,
} = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getIdFromUrl(url) {
  return url.split("/")[2] || null;
}

async function userController(req, res) {
  try {
    if (req.method === "GET" && req.url === "/users") {
      const users = await userService.getAllUsers();
      return success(res, users, "Users fetched successfully");
    }

    if (req.method === "GET" && req.url.startsWith("/users/")) {
      const id = getIdFromUrl(req.url);
      const user = await userService.getUserById(id);
      return success(res, user, "User fetched successfully");
    }

    if (req.method === "POST" && req.url === "/users") {
      const data = await parseJsonBody(req);
      const validationError = validateCreateUser(data);

      if (validationError) {
        return fail(res, validationError, HTTP_STATUS.BAD_REQUEST);
      }

      const user = await userService.createUser(data);
      return created(res, user, "User created successfully");
    }

    if (req.method === "PUT" && req.url.startsWith("/users/")) {
      const id = getIdFromUrl(req.url);
      const data = await parseJsonBody(req);
      const validationError = validateUpdateUser(data);

      if (validationError) {
        return fail(res, validationError, HTTP_STATUS.BAD_REQUEST);
      }

      const user = await userService.updateUser(id, data);
      return success(res, user, "User updated successfully");
    }

    if (req.method === "DELETE" && req.url.startsWith("/users/")) {
      const id = getIdFromUrl(req.url);
      await userService.deleteUser(id);
      return success(res, null, "User deleted successfully");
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

module.exports = userController;