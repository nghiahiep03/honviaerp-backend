let boms = [
  {
    id: "bom-1",
    bomCode: "BOM-001",
    productCode: "FG-BOX-01",
    productName: "Metal Box",
    version: "v1.0",
    isActive: true,
    items: [
      {
        materialCode: "RM-STEEL-01",
        materialName: "Steel Coil",
        quantity: 1.2,
        unit: "kg",
        lossRate: 2,
        note: "Main material",
      },
    ],
    note: "Default BOM for Metal Box",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  },
];

async function findAll() {
  return boms;
}

async function findById(id) {
  return boms.find((item) => item.id === id) || null;
}

async function findByBomCode(bomCode) {
  return boms.find((item) => item.bomCode === bomCode) || null;
}

async function insert(data) {
  boms.push(data);
  return data;
}

async function updateById(id, payload) {
  const index = boms.findIndex((item) => item.id === id);
  if (index === -1) return null;

  boms[index] = {
    ...boms[index],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  return boms[index];
}

async function deleteById(id) {
  const existed = boms.some((item) => item.id === id);
  if (!existed) return false;

  boms = boms.filter((item) => item.id !== id);
  return true;
}

module.exports = {
  findAll,
  findById,
  findByBomCode,
  insert,
  updateById,
  deleteById,
};