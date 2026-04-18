function internalCodeSchema(data = {}) {
  return {
    id: data.id || "",
    codeType: data.codeType || "",
    code: data.code || "",
    name: data.name || "",
    description: data.description || "",
    parentCode: data.parentCode || "",
    status: data.status || "active",
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = internalCodeSchema;