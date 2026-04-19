const BaseRepository = require("../../shared/db/base.repository");
const { ScanCommand } = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-warehouse-manager`;

class WarehouseManagerRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }

  async findByWarehouseAndItem(warehouseId, itemCode, batchCode) {
    const result = await this.client.send(new ScanCommand({
      TableName: this.tableName,
      FilterExpression: "#w = :w AND #i = :i AND #b = :b",
      ExpressionAttributeNames: { "#w": "warehouseId", "#i": "itemCode", "#b": "batchCode" },
      ExpressionAttributeValues: { ":w": warehouseId, ":i": itemCode, ":b": batchCode || "" },
    }));
    return result.Items?.[0] || null;
  }
}

const repository = new WarehouseManagerRepository();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  findByWarehouseAndItem: (wId, iCode, bCode) => repository.findByWarehouseAndItem(wId, iCode, bCode),
  insert: (data) => repository.insert(data),
  updateById: (id, payload) => repository.updateById(id, payload),
  deleteById: (id) => repository.deleteById(id),
};