const BaseRepository = require("../../shared/db/base.repository");
const { ScanCommand } = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-trace-events`;

class TraceEventRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }

  async findByLotCode(lotCode) {
    const result = await this.client.send(new ScanCommand({
      TableName: this.tableName,
      FilterExpression: "#l = :l",
      ExpressionAttributeNames: { "#l": "lotCode" },
      ExpressionAttributeValues: { ":l": lotCode },
    }));
    return result.Items || [];
  }

  async findByReferenceCode(referenceCode) {
    return this.findWhere("referenceCode", referenceCode);
  }
}

const repository = new TraceEventRepository();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  findByLotCode: (lotCode) => repository.findByLotCode(lotCode),
  findByReferenceCode: (code) => repository.findByReferenceCode(code),
  insert: (data) => repository.insert(data),
};