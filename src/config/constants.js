const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,

  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,

  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
};

const APP_MESSAGE = {
  SUCCESS: "Success",
  CREATED: "Created successfully",
  UPDATED: "Updated successfully",
  DELETED: "Deleted successfully",

  BAD_REQUEST: "Bad request",
  UNAUTHORIZED: "Unauthorized",
  FORBIDDEN: "Forbidden",
  NOT_FOUND: "Resource not found",
  CONFLICT: "Conflict",
  INTERNAL_SERVER_ERROR: "Internal server error",
};

const USER_ROLE = {
  SUPER_ADMIN: "super_admin",
  ADMIN: "admin",
  MANAGER: "manager",
  STAFF: "staff",
  USER: "user",
};

const MODULE_NAME = {
  AUTH: "auth",
  USER: "user",
  FARM: "farm",
  PROCUREMENT: "procurement",
  FACTORY: "factory",
  WAREHOUSE: "warehouse",
  LOGISTICS: "logistics",
  DISTRIBUTION: "distribution",
  REPORT: "report",
  SYSTEM: "system",
};

const ORDER_STATUS = {
  DRAFT: "draft",
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
  PROCESSING: "processing",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

const FILE_TYPE = {
  IMAGE: "image",
  PDF: "pdf",
  EXCEL: "excel",
  CSV: "csv",
  DOCUMENT: "document",
};

const CONTENT_TYPE = {
  JSON: "application/json",
  FORM_DATA: "multipart/form-data",
};

module.exports = {
  HTTP_STATUS,
  APP_MESSAGE,
  USER_ROLE,
  MODULE_NAME,
  ORDER_STATUS,
  FILE_TYPE,
  CONTENT_TYPE,
};