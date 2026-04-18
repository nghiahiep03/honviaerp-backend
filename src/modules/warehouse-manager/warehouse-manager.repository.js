let stocks = [
  {
    id: "stock-1",
    warehouseId: "wh-1",
    itemCode: "RM-STEEL-01",
    itemName: "Steel Coil",
    batchCode: "BATCH-001",
    quantity: 100,
    unit: "kg",
    minStock: 20,
    maxStock: 500,
    note: "Opening stock",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  },
];

async function findAll() {
  return stocks;
}

async function findById(id) {
  return stocks.find((item) => item.id === id) || null;
}

async function findByWarehouseAndItem(warehouseId, itemCode, batchCode = "") {
  return (
    stocks.find(
      (item) =>
        item.warehouseId === warehouseId &&
        item.itemCode === itemCode &&
        (item.batchCode || "") === batchCode
    ) || null
  );
}

async function insert(data) {
  stocks.push(data);
  return data;
}

async function updateById(id, payload) {
  const index = stocks.findIndex((item) => item.id === id);
  if (index === -1) return null;

  stocks[index] = {
    ...stocks[index],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  return stocks[index];
}

async function deleteById(id) {
  const existed = stocks.some((item) => item.id === id);
  if (!existed) return false;

  stocks = stocks.filter((item) => item.id !== id);
  return true;
}

module.exports = {
  findAll,
  findById,
  findByWarehouseAndItem,
  insert,
  updateById,
  deleteById,
};