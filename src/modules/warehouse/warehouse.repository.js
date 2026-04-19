const BaseRepository = require("../../shared/db/base.repository");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-warehouses`;

class WarehouseRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }
  async findByCode(code) { return this.findOneByIndex("code-index", "code", code); }
}

const repository = new WarehouseRepository();

async function seedIfEmpty() {
  try {
    const items = await repository.findAll();
    if (items.length === 0) {
      await repository.insert({ id: "wh-1", warehouseCode: "WH-001", code: "WH-001", warehouseName: "Main Warehouse", warehouseType: "raw", location: "Hanoi", manager: "Admin", status: "active", note: "Main raw material warehouse", createdAt: new Date().toISOString(), updatedAt: null });
    }
  } catch(e) {}
}
seedIfEmpty();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  findByCode: (code) => repository.findByCode(code),
  insert: (data) => repository.insert(data),
  updateById: (id, payload) => repository.updateById(id, payload),
  deleteById: (id) => repository.deleteById(id),
};