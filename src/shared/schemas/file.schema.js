function fileSchema(data = {}) {
  return {
    id: data.id || "",
    fileName: data.fileName || "",
    fileType: data.fileType || "",
    moduleName: data.moduleName || "",
    referenceId: data.referenceId || "",
    fileUrl: data.fileUrl || "",
    uploadedBy: data.uploadedBy || "system",
    note: data.note || "",
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = fileSchema;