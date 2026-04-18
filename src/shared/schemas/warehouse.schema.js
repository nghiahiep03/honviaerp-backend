function warehouseSchema(data = {}) {
  return {
    id: data.id || "",
    name: data.name || "",
    code: data.code || "",
    location: data.location || "",
    manager: data.manager || "",
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = warehouseSchema;