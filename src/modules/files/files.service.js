const { randomUUID } = require("crypto");
const repository = require("./files.repository");
const { NotFoundError } = require("../../core/app-errors");

async function getAllFiles() {
  return repository.findAll();
}

async function getFileById(id) {
  const file = await repository.findById(id);

  if (!file) {
    throw new NotFoundError("File not found");
  }

  return file;
}

async function createFile(data) {
  const file = {
    id: randomUUID(),
    fileName: data.fileName,
    fileType: data.fileType,
    moduleName: data.moduleName || "",
    referenceId: data.referenceId || "",
    fileUrl: data.fileUrl || "",
    uploadedBy: data.uploadedBy || "system",
    note: data.note || "",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  };

  await repository.insert(file);
  return file;
}

async function updateFile(id, data) {
  const existed = await repository.findById(id);

  if (!existed) {
    throw new NotFoundError("File not found");
  }

  return repository.updateById(id, data);
}

async function deleteFile(id) {
  const deleted = await repository.deleteById(id);

  if (!deleted) {
    throw new NotFoundError("File not found");
  }

  return true;
}

module.exports = {
  getAllFiles,
  getFileById,
  createFile,
  updateFile,
  deleteFile,
};