const BaseRepository = require("../../shared/db/base.repository");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-boms`;

class BomRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }
  async findByBomCode(bomCode) { return this.findOneByIndex("bomCode-index", "bomCode", bomCode); }
}

const repository = new BomRepository();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  findByBomCode: (code) => repository.findByBomCode(code),
  insert: (data) => repository.insert(data),
  updateById: (id, payload) => repository.updateById(id, payload),
  deleteById: (id) => repository.deleteById(id),
};