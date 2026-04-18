let farms = [
  {
    id: "farm-1",
    farmCode: "FARM-001",
    farmName: "Thai Binh Clam Farm",
    location: "Thai Binh",
    owner: "Honvia",
    area: 120,
    areaUnit: "ha",
    species: "Meretrix lyrata",
    status: "active",
    note: "Main clam farming area",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  },
];

async function findAll() {
  return farms;
}

async function findById(id) {
  return farms.find((item) => item.id === id) || null;
}

async function findByFarmCode(farmCode) {
  return farms.find((item) => item.farmCode === farmCode) || null;
}

async function insert(data) {
  farms.push(data);
  return data;
}

async function updateById(id, payload) {
  const index = farms.findIndex((item) => item.id === id);
  if (index === -1) return null;

  farms[index] = {
    ...farms[index],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  return farms[index];
}

async function deleteById(id) {
  const existed = farms.some((item) => item.id === id);
  if (!existed) return false;

  farms = farms.filter((item) => item.id !== id);
  return true;
}

module.exports = {
  findAll,
  findById,
  findByFarmCode,
  insert,
  updateById,
  deleteById,
};