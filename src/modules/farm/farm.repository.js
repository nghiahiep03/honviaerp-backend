const BaseRepository = require("../../shared/db/base.repository");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-farms`;

class FarmRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }
  async findByFarmCode(farmCode) { return this.findOneByIndex("farmCode-index", "farmCode", farmCode); }
}

const repository = new FarmRepository();

async function seedIfEmpty() {
  try {
    const items = await repository.findAll();
    if (items.length === 0) {
      await repository.insert({ id: "farm-1", farmCode: "FARM-001", farmName: "Thai Binh Clam Farm", location: "Thai Binh", owner: "Honvia", area: 120, areaUnit: "ha", species: "Meretrix lyrata", status: "active", note: "Main clam farming area", createdAt: new Date().toISOString(), updatedAt: null });
    }
  } catch(e) {}
}
seedIfEmpty();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  findByFarmCode: (code) => repository.findByFarmCode(code),
  insert: (data) => repository.insert(data),
  updateById: (id, payload) => repository.updateById(id, payload),
  deleteById: (id) => repository.deleteById(id),
};