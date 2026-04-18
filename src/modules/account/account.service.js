const { randomUUID } = require("crypto");
const accountRepository = require("./account.repository");
const {
  ConflictError,
  NotFoundError,
} = require("../../core/app-errors");

function sanitizeAccount(account) {
  if (!account) return null;

  const { password, ...rest } = account;
  return rest;
}

async function getAllAccounts() {
  const accounts = await accountRepository.findAll();
  return accounts.map(sanitizeAccount);
}

async function getAccountById(id) {
  const account = await accountRepository.findById(id);

  if (!account) {
    throw new NotFoundError("Account not found");
  }

  return sanitizeAccount(account);
}

async function createAccount(data) {
  const existing = await accountRepository.findByEmail(data.email);
  if (existing) {
    throw new ConflictError("Email already exists");
  }

  const account = {
    id: randomUUID(),
    name: data.name,
    email: data.email,
    password: data.password,
    role: data.role,
    department: data.department || "",
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: new Date().toISOString(),
    updatedAt: null,
  };

  const inserted = await accountRepository.insert(account);
  return sanitizeAccount(inserted);
}

async function updateAccount(id, data) {
  const existing = await accountRepository.findById(id);
  if (!existing) {
    throw new NotFoundError("Account not found");
  }

  if (data.email && data.email !== existing.email) {
    const emailUsed = await accountRepository.findByEmail(data.email);
    if (emailUsed) {
      throw new ConflictError("Email already exists");
    }
  }

  const updated = await accountRepository.updateById(id, data);
  return sanitizeAccount(updated);
}

async function deleteAccount(id) {
  const deleted = await accountRepository.deleteById(id);

  if (!deleted) {
    throw new NotFoundError("Account not found");
  }

  return true;
}

module.exports = {
  getAllAccounts,
  getAccountById,
  createAccount,
  updateAccount,
  deleteAccount,
};