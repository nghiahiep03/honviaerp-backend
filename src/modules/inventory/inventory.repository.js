let inventories = [
  {
    id: "inv-1",
    warehouseId: "wh-1",
    itemCode: "CLAM-001",
    itemName: "Frozen Clam Meat",
    lotCode: "LOT-001",
    quantity: 1000,
    unit: "kg",
    status: "available",
    note: "Initial stock",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  },
];

async function findAll() {
  return inventories;
}

async function findById(id) {
  return inventories.find((item) => item.id === id) || null;
}

async function findDuplicate({ warehouseId, itemCode, lotCode }) {
  return (
    inventories.find(
      (item) =>
        item.warehouseId === warehouseId &&
        item.itemCode === itemCode &&
        item.lotCode === lotCode
    ) || null
  );
}

async function insert(data) {
  inventories.push(data);
  return data;
}

async function updateById(id, payload) {
  const index = inventories.findIndex((item) => item.id === id);
  if (index === -1) return null;

  inventories[index] = {
    ...inventories[index],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  return inventories[index];
}

async function deleteById(id) {
  const existed = inventories.some((item) => item.id === id);
  if (!existed) return false;

  inventories = inventories.filter((item) => item.id !== id);
  return true;
}

module.exports = {
  findAll,
  findById,
  findDuplicate,
  insert,
  updateById,
  deleteById,
};