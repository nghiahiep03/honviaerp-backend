function toAccountEntity(data = {}) {
  return {
    id: data.id || "",
    name: data.name || "",
    email: data.email || "",
    password: data.password || "",
    role: data.role || "user",
    department: data.department || "",
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

function toAccountResponse(data = {}) {
  return {
    id: data.id || "",
    name: data.name || "",
    email: data.email || "",
    role: data.role || "user",
    department: data.department || "",
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: data.createdAt || null,
    updatedAt: data.updatedAt || null,
  };
}

function toAccountListResponse(items = []) {
  return items.map(toAccountResponse);
}

module.exports = {
  toAccountEntity,
  toAccountResponse,
  toAccountListResponse,
};