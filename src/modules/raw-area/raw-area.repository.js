const BaseRepository = require("../../shared/db/base.repository");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-raw-areas`;

class RawAreaRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }
  async findByMaterialCode(materialCode) { return this.findOneByIndex("materialCode-index", "materialCode", materialCode); }
}

const repository = new RawAreaRepository();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  findByMaterialCode: (code) => repository.findByMaterialCode(code),
  insert: (data) => repository.insert(data),
  updateById: (id, payload) => repository.updateById(id, payload),
  deleteById: (id) => repository.deleteById(id),
};