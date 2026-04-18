let transactions = [];

async function findAll() {
  return transactions;
}

async function findById(id) {
  return transactions.find((t) => t.id === id) || null;
}

async function insert(data) {
  transactions.push(data);
  return data;
}

module.exports = {
  findAll,
  findById,
  insert,
};