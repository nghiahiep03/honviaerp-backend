function hasRole(user, allowedRoles = []) {
  if (!user || !user.role) return false;
  return allowedRoles.includes(user.role);
}

function ensureRole(user, allowedRoles = []) {
  if (!hasRole(user, allowedRoles)) {
    throw new Error("Permission denied");
  }

  return true;
}

module.exports = {
  hasRole,
  ensureRole,
};