function userSchema(data = {}) {
  return {
    id: data.id || "",
    name: data.name || "",
    email: data.email || "",
    role: data.role || "user",
    department: data.department || "",
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = userSchema;