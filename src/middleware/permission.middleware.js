const {
  authorize,
  authorizeMinRole,
  authorizePermission,
} = require("../core/auth");

function requireRoles(req, allowedRoles = []) {
  const user = req.user;
  authorize(user, allowedRoles);
  return true;
}

function requireMinRole(req, minRole) {
  const user = req.user;
  authorizeMinRole(user, minRole);
  return true;
}

function requirePermission(req, permission) {
  const user = req.user;
  authorizePermission(user, permission);
  return true;
}

module.exports = {
  requireRoles,
  requireMinRole,
  requirePermission,
};