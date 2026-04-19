const BaseRepository = require("../../shared/db/base.repository");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-productions`;

class ProductionRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }

  async getByCode(productionCode) { return this.findOneByIndex("orderCode-index", "orderCode", productionCode); }
  async findBySourceLotCode(sourceLotCode) { return this.findWhere("sourceLotCode", sourceLotCode); }
  async findByFgLotCode(fgLotCode) { return this.findWhere("fgLotCode", fgLotCode); }
  async findByStatus(status) { return this.findWhere("status", status); }
}

const repository = new ProductionRepository();

module.exports = {
  getAll: () => repository.findAll(),
  getById: (id) => repository.findById(id),
  getByCode: (code) => repository.getByCode(code),
  insert: (data) => repository.insert(data),
  updateById: (id, payload) => repository.updateById(id, payload),
  findBySourceLotCode: (code) => repository.findBySourceLotCode(code),
  findByFgLotCode: (code) => repository.findByFgLotCode(code),
  findByStatus: (status) => repository.findByStatus(status),
  removeById: (id) => repository.deleteById(id),
};