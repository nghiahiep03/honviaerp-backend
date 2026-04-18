function bomSchema(data = {}) {
  return {
    id: data.id || "",
    bomCode: data.bomCode || "",
    productCode: data.productCode || "",
    productName: data.productName || "",
    version: data.version || "v1.0",
    isActive: data.isActive !== undefined ? data.isActive : true,
    items: Array.isArray(data.items) ? data.items : [],
    note: data.note || "",
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = bomSchema;