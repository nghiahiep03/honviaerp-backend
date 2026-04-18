const { randomUUID } = require("crypto");
const { buildUser } = require("./user.model");
const {
  ConflictError,
  NotFoundError,
} = require("../../core/app-errors");

let users = [
  buildUser({
    id: "1",
    name: "Andy",
    email: "andy@gmail.com",
    role: "user",
    department: "sales",
    isActive: true,
    createdAt: new Date().toISOString(),
  }),
];

async function getAllUsers() {
  return users;
}

async function getUserById(id) {
  const user = users.find((item) => item.id === id);

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return user;
}

async function createUser(data) {
  const existed = users.find((item) => item.email === data.email);
  if (existed) {
    throw new ConflictError("Email already exists");
  }

  const user = buildUser({
    id: randomUUID(),
    name: data.name,
    email: data.email,
    role: data.role || "user",
    department: data.department || "",
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: new Date().toISOString(),
    updatedAt: null,
  });

  users.push(user);
  return user;
}

async function updateUser(id, data) {
  const index = users.findIndex((item) => item.id === id);

  if (index === -1) {
    throw new NotFoundError("User not found");
  }

  if (data.email && data.email !== users[index].email) {
    const existed = users.find((item) => item.email === data.email);
    if (existed) {
      throw new ConflictError("Email already exists");
    }
  }

  users[index] = buildUser({
    ...users[index],
    ...data,
    id: users[index].id,
    createdAt: users[index].createdAt,
    updatedAt: new Date().toISOString(),
  });

  return users[index];
}

async function deleteUser(id) {
  const existed = users.some((item) => item.id === id);

  if (!existed) {
    throw new NotFoundError("User not found");
  }

  users = users.filter((item) => item.id !== id);
  return true;
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};