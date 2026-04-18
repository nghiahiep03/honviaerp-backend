let warehouses = [
  {
    id: "wh-1",
    warehouseCode: "WH-001",
    warehouseName: "Main Warehouse",
    warehouseType: "raw",
    location: "Hanoi",
    manager: "Admin",
    status: "active",
    note: "Main raw material warehouse",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  },
];

async function findAll() {
  return warehouses;
}

async function findById(id) {
  return warehouses.find((w) => w.id === id) || null;
}

async function findByCode(warehouseCode) {
  return warehouses.find((w) => w.warehouseCode === warehouseCode) || null;
}

async function insert(data) {
  warehouses.push(data);
  return data;
}

async function updateById(id, payload) {
  const index = warehouses.findIndex((w) => w.id === id);
  if (index === -1) return null;

  warehouses[index] = {
    ...warehouses[index],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  return warehouses[index];
}

async function deleteById(id) {
  const existed = warehouses.some((w) => w.id === id);
  if (!existed) return false;

  warehouses = warehouses.filter((w) => w.id !== id);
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