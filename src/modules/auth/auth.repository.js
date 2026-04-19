const BaseRepository = require("../../shared/db/base.repository");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-users`;

class AuthRepository extends BaseRepository {
  constructor() {
    super(TABLE_NAME);
  }

  async findByEmail(email) {
    return this.findOneByIndex("email-index", "email", email);
  }
}

const repository = new AuthRepository();

async function seedIfEmpty() {
  try {
    const users = await repository.findAll();
    if (users.length === 0) {
      await repository.insert({ id: "admin-1", name: "Admin", email: "admin@honvia.com", password: "123", role: "admin", isActive: true, createdAt: new Date().toISOString() });
      await repository.insert({ id: "user-1", name: "Andy", email: "andy@gmail.com", password: "123", role: "user", isActive: true, createdAt: new Date().toISOString() });
    }
  } catch(e) {}
}
seedIfEmpty();

module.exports = {
  findByEmail: (email) => repository.findByEmail(email),
  findById: (id) => repository.findById(id),
  getAllAuthUsers: () => repository.findAll(),
};