function paymentHistorySchema(data = {}) {
  return {
    id: data.id || "",
    referenceType: data.referenceType || "",
    referenceId: data.referenceId || "",
    paymentNo: data.paymentNo || "",
    amount: Number(data.amount || 0),
    currency: data.currency || "VND",
    paymentMethod: data.paymentMethod || "",
    paymentDate: data.paymentDate || "",
    status: data.status || "pending",
    note: data.note || "",
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = paymentHistorySchema;