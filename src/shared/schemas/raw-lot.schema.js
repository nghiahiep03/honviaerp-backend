function rawLotSchema(data = {}) {
  return {
    id: data.id || "",
    materialCode: data.materialCode || "",
    materialName: data.materialName || "",
    category: data.category || "",
    unit: data.unit || "",
    specification: data.specification || "",
    origin: data.origin || "",
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = rawLotSchema;