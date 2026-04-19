const BaseRepository = require("../../shared/db/base.repository");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-files`;

class FilesRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }
}

const repository = new FilesRepository();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  insert: (data) => repository.insert(data),
  updateById: (id, payload) => repository.updateById(id, payload),
  deleteById: (id) => repository.deleteById(id),
};