let rawAreas = [
  {
    id: "raw-1",
    materialCode: "RM-STEEL-01",
    materialName: "Steel Coil",
    category: "steel",
    unit: "kg",
    specification: "SPHC 1.2mm",
    origin: "Korea",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: null,
  },
];

async function findAll() {
  return rawAreas;
}

async function findById(id) {
  return rawAreas.find((item) => item.id === id) || null;
}

async function findByMaterialCode(materialCode) {
  return rawAreas.find((item) => item.materialCode === materialCode) || null;
}

async function insert(data) {
  rawAreas.push(data);
  return data;
}

async function updateById(id, payload) {
  const index = rawAreas.findIndex((item) => item.id === id);
  if (index === -1) return null;

  rawAreas[index] = {
    ...rawAreas[index],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  return rawAreas[index];
}

async function deleteById(id) {
  const existed = rawAreas.some((item) => item.id === id);
  if (!existed) return false;

  rawAreas = rawAreas.filter((item) => item.id !== id);
  return true;
}

module.exports = {
  findAll,
  findById,
  findByMaterialCode,
  insert,
  updateById,
  deleteById,
};