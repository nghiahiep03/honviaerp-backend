let traces = [
  {
    id: "tr-1",
    eventType: "inbound",
    itemCode: "RM-STEEL-01",
    batchCode: "BATCH-001",
    warehouseId: "wh-1",
    quantity: 100,
    unit: "kg",
    actor: "Admin",
    note: "Initial inbound stock",
    referenceNo: "REF-001",
    createdAt: new Date().toISOString(),
  },
];

async function findAll() {
  return traces;
}

async function findById(id) {
  return traces.find((item) => item.id === id) || null;
}

async function insert(data) {
  traces.push(data);
  return data;
}

module.exports = {
  findAll,
  findById,
  insert,
};