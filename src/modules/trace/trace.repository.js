const BaseRepository = require("../../shared/db/base.repository");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-traces`;

class TraceRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }
}

const repository = new TraceRepository();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  insert: (data) => repository.insert(data),
};