function subscriptionSchema(data = {}) {
  return {
    id: data.id || "",
    companyId: data.companyId || "",
    planCode: data.planCode || "",
    planName: data.planName || "",
    startDate: data.startDate || "",
    endDate: data.endDate || "",
    amount: Number(data.amount || 0),
    currency: data.currency || "VND",
    status: data.status || "active",
    note: data.note || "",
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = subscriptionSchema;