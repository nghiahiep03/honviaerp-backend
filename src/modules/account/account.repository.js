const BaseRepository = require("../../shared/db/base.repository");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-accounts`;

class AccountRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }
  async findByEmail(email) { return this.findOneByIndex("email-index", "email", email); }
}

const repository = new AccountRepository();

async function seedIfEmpty() {
  try {
    const items = await repository.findAll();
    if (items.length === 0) {
      await repository.insert({ id: "acc-1", name: "Admin", email: "admin@honvia.com", password: "123", role: "admin", department: "system", isActive: true, createdAt: new Date().toISOString(), updatedAt: null });
    }
  } catch(e) {}
}
seedIfEmpty();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  findByEmail: (email) => repository.findByEmail(email),
  insert: (data) => repository.insert(data),
  updateById: (id, payload) => repository.updateById(id, payload),
  deleteById: (id) => repository.deleteById(id),
};