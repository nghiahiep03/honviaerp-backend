let authUsers = [
  {
    id: "admin-1",
    name: "Admin",
    email: "admin@honvia.com",
    password: "123456",
    role: "admin",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "user-1",
    name: "Andy",
    email: "andy@gmail.com",
    password: "123456",
    role: "user",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
];

async function findByEmail(email) {
  return authUsers.find((user) => user.email === email) || null;
}

async function findById(id) {
  return authUsers.find((user) => user.id === id) || null;
}

async function getAllAuthUsers() {
  return authUsers;
}

module.exports = {
  findByEmail,
  findById,
  getAllAuthUsers,
};