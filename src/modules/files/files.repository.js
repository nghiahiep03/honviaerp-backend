let files = [
  {
    id: "file-1",
    fileName: "bom-metal-box.pdf",
    fileType: "pdf",
    moduleName: "bom",
    referenceId: "bom-1",
    fileUrl: "/mock-files/bom-metal-box.pdf",
    uploadedBy: "Admin",
    note: "BOM reference document",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  },
];

async function findAll() {
  return files;
}

async function findById(id) {
  return files.find((item) => item.id === id) || null;
}

async function insert(data) {
  files.push(data);
  return data;
}

async function updateById(id, payload) {
  const index = files.findIndex((item) => item.id === id);
  if (index === -1) return null;

  files[index] = {
    ...files[index],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  return files[index];
}

async function deleteById(id) {
  const existed = files.some((item) => item.id === id);
  if (!existed) return false;

  files = files.filter((item) => item.id !== id);
  return true;
}

module.exports = {
  findAll,
  findById,
  insert,
  updateById,
  deleteById,
};