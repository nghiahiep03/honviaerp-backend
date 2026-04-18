function aiLogSchema(data = {}) {
  return {
    id: data.id || "",
    moduleName: data.moduleName || "",
    action: data.action || "",
    prompt: data.prompt || "",
    response: data.response || "",
    model: data.model || "",
    tokensUsed: Number(data.tokensUsed || 0),
    status: data.status || "success",
    createdBy: data.createdBy || "system",
    createdAt: data.createdAt || new Date().toISOString(),
  };
}

module.exports = aiLogSchema;