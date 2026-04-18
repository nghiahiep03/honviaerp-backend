let rawLots = [
  {
    id: "rawlot-1",
    rawLotCode: "RAWLOT-001",
    farmId: "farm-1",
    species: "Meretrix lyrata",
    harvestDate: "2026-04-15",
    quantity: 1000,
    unit: "kg",
    status: "available",
    note: "Initial raw lot",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  },
];

async function findAll() {
  return rawLots;
}

async function findById(id) {
  return rawLots.find((x) => x.id === id) || null;
}

async function findByCode(rawLotCode) {
  return rawLots.find((x) => x.rawLotCode === rawLotCode) || null;
}

async function insert(data) {
  rawLots.push(data);
  return data;
}

async function updateById(id, payload) {
  const index = rawLots.findIndex((x) => x.id === id);
  if (index === -1) return null;

  rawLots[index] = {
    ...rawLots[index],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  return rawLots[index];
}

async function deleteById(id) {
  const existed = rawLots.some((x) => x.id === id);
  if (!existed) return false;

  rawLots = rawLots.filter((x) => x.id !== id);
  return true;
}

module.exports = {
  findAll,
  findById,
  findByCode,
  insert,
  updateById,
  deleteById,
};