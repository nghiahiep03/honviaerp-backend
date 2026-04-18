const jwt = require("jsonwebtoken");
const { UnauthorizedError, ForbiddenError } = require("./app-errors");
const env = require("../config/env");

const JWT_SECRET = env.jwt.secret;
const JWT_EXPIRES_IN = env.jwt.expiresIn;

// ─── TOKEN ───────────────────────────────────────────────────────────────────

function getBearerToken(req) {
  const authHeader = req.headers?.authorization || req.headers?.Authorization;

  if (!authHeader || typeof authHeader !== "string") {
    return null;
  }

  if (!authHeader.startsWith("Bearer ")) {
    return null;
  }

  return authHeader.slice(7).trim();
}

function generateAccessToken(payload) {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

function verifyAccessToken(token) {
  if (!token) {
    throw new UnauthorizedError("Access token is required");
  }

  // dev tokens — chỉ dùng khi NODE_ENV=development
  if (process.env.NODE_ENV === "development") {
    if (token === "dev-admin-token") {
      return { id: "admin-1", name: "Admin", role: "admin", permissions: [] };
    }
    if (token === "dev-user-token") {
      return { id: "user-1", name: "User", role: "user", permissions: [] };
    }
    if (token === "dev-manager-token") {
      return { id: "manager-1", name: "Manager", role: "manager", permissions: [] };
    }
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded;
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      throw new UnauthorizedError("Token has expired");
    }
    if (err.name === "JsonWebTokenError") {
      throw new UnauthorizedError("Invalid token");
    }
    throw new UnauthorizedError("Token verification failed");
  }
}

// ─── AUTH ────────────────────────────────────────────────────────────────────

function authenticate(req) {
  const token = getBearerToken(req);
  const user = verifyAccessToken(token);
  req.user = user;
  return user;
}

// ─── RBAC ────────────────────────────────────────────────────────────────────

// Role hierarchy: admin > manager > user
const ROLE_HIERARCHY = {
  admin: 3,
  manager: 2,
  user: 1,
};

function hasRole(user, allowedRoles = []) {
  if (!user?.role) return false;
  return allowedRoles.includes(user.role);
}

function hasMinRole(user, minRole) {
  if (!user?.role) return false;
  const userLevel = ROLE_HIERARCHY[user.role] || 0;
  const minLevel = ROLE_HIERARCHY[minRole] || 0;
  return userLevel >= minLevel;
}

function hasPermission(user, permission) {
  if (!user) return false;
  if (user.role === "admin") return true; // admin có tất cả quyền
  return user.permissions?.includes(permission) || false;
}

function authorize(user, allowedRoles = []) {
  if (!user) {
    throw new UnauthorizedError("Unauthorized");
  }

  if (!hasRole(user, allowedRoles)) {
    throw new ForbiddenError(
      `Required roles: ${allowedRoles.join(", ")}. Your role: ${user.role}`
    );
  }

  return true;
}

function authorizeMinRole(user, minRole) {
  if (!user) {
    throw new UnauthorizedError("Unauthorized");
  }

  if (!hasMinRole(user, minRole)) {
    throw new ForbiddenError(
      `Required minimum role: ${minRole}. Your role: ${user.role}`
    );
  }

  return true;
}

function authorizePermission(user, permission) {
  if (!user) {
    throw new UnauthorizedError("Unauthorized");
  }

  if (!hasPermission(user, permission)) {
    throw new ForbiddenError(`Missing permission: ${permission}`);
  }

  return true;
}

module.exports = {
  getBearerToken,
  generateAccessToken,
  verifyAccessToken,
  authenticate,
  authorize,
  authorizeMinRole,
  authorizePermission,
  hasRole,
  hasMinRole,
  hasPermission,
  ROLE_HIERARCHY,
};