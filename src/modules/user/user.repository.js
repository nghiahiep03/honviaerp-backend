const BaseRepository = require("../../shared/db/base.repository");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-users`;

class UserRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }
  async findByEmail(email) { return this.findOneByIndex("email-index", "email", email); }
}

const repository = new UserRepository();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  findByEmail: (email) => repository.findByEmail(email),
  insert: (data) => repository.insert(data),
  updateById: (id, payload) => repository.updateById(id, payload),
  deleteById: (id) => repository.deleteById(id),
};