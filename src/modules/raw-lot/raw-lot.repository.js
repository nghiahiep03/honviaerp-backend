const BaseRepository = require("../../shared/db/base.repository");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-raw-lots`;

class RawLotRepository extends BaseRepository {
  constructor() {
    super(TABLE_NAME);
  }

  async findByCode(rawLotCode) {
    return this.findOneByIndex("rawLotCode-index", "rawLotCode", rawLotCode);
  }
}

const repository = new RawLotRepository();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  findByCode: (rawLotCode) => repository.findByCode(rawLotCode),
  insert: (data) => repository.insert(data),
  updateById: (id, payload) => repository.updateById(id, payload),
  deleteById: (id) => repository.deleteById(id),
};