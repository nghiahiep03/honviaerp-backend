const { randomUUID } = require("crypto");
const { buildUser } = require("./user.model");
const userRepository = require("./user.repository");
const { ConflictError, NotFoundError } = require("../../core/app-errors");

async function getAllUsers() {
  return userRepository.findAll();
}

async function getUserById(id) {
  const user = await userRepository.findById(id);
  if (!user) throw new NotFoundError("User not found");
  return user;
}

async function createUser(data) {
  const existed = await userRepository.findByEmail(data.email);
  if (existed) throw new ConflictError("Email already exists");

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

  return userRepository.insert(user);
}

async function updateUser(id, data) {
  const existed = await userRepository.findById(id);
  if (!existed) throw new NotFoundError("User not found");

  if (data.email && data.email !== existed.email) {
    const emailUsed = await userRepository.findByEmail(data.email);
    if (emailUsed) throw new ConflictError("Email already exists");
  }

  return userRepository.updateById(id, {
    ...data,
    updatedAt: new Date().toISOString(),
  });
}

async function deleteUser(id) {
  const deleted = await userRepository.deleteById(id);
  if (!deleted) throw new NotFoundError("User not found");
  return true;
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};