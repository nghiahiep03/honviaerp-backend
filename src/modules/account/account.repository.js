let accounts = [
  {
    id: "acc-1",
    name: "Admin",
    email: "admin@honvia.com",
    password: "123456",
    role: "admin",
    department: "system",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: null,
  },
  {
    id: "acc-2",
    name: "Andy",
    email: "andy@gmail.com",
    password: "123456",
    role: "user",
    department: "sales",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: null,
  },
];

async function findAll() {
  return accounts;
}

async function findById(id) {
  return accounts.find((item) => item.id === id) || null;
}

async function findByEmail(email) {
  return accounts.find((item) => item.email === email) || null;
}

async function insert(account) {
  accounts.push(account);
  return account;
}

async function updateById(id, payload) {
  const index = accounts.findIndex((item) => item.id === id);

  if (index === -1) return null;

  accounts[index] = {
    ...accounts[index],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  return accounts[index];
}

async function deleteById(id) {
  const existed = accounts.some((item) => item.id === id);
  if (!existed) return false;

  accounts = accounts.filter((item) => item.id !== id);
  return true;
}

module.exports = {
  findAll,
  findById,
  findByEmail,
  insert,
  updateById,
  deleteById,
};