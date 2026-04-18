function farmSchema(data = {}) {
  return {
    id: data.id || "",
    farmCode: data.farmCode || "",
    farmName: data.farmName || "",
    location: data.location || "",
    owner: data.owner || "",
    area: Number(data.area || 0),
    areaUnit: data.areaUnit || "ha",
    species: data.species || "",
    status: data.status || "active",
    note: data.note || "",
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = farmSchema;