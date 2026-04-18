function companySchema(data = {}) {
  return {
    id: data.id || "",
    companyCode: data.companyCode || "",
    companyName: data.companyName || "",
    taxCode: data.taxCode || "",
    country: data.country || "",
    address: data.address || "",
    phone: data.phone || "",
    email: data.email || "",
    website: data.website || "",
    status: data.status || "active",
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || null,
  };
}

module.exports = companySchema;