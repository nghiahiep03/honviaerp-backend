const BaseRepository = require("../../shared/db/base.repository");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-lot-links`;

class LotLinkRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }

  async findByParentLotCode(parentLotCode) {
    return this.findWhere("parentLotCode", parentLotCode);
  }

  async findByChildLotCode(childLotCode) {
    return this.findWhere("childLotCode", childLotCode);
  }
}

const repository = new LotLinkRepository();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  findByParentLotCode: (code) => repository.findByParentLotCode(code),
  findByChildLotCode: (code) => repository.findByChildLotCode(code),
  insert: (data) => repository.insert(data),
};