const BaseRepository = require("../../shared/db/base.repository");
const { ScanCommand } = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = `${process.env.DYNAMO_TABLE_PREFIX || "honviaerp-backend-prod"}-inventories`;

class InventoryRepository extends BaseRepository {
  constructor() { super(TABLE_NAME); }

  async findDuplicate({ warehouseId, itemCode, lotCode }) {
    const result = await this.client.send(new ScanCommand({
      TableName: this.tableName,
      FilterExpression: "#w = :w AND #i = :i AND #l = :l",
      ExpressionAttributeNames: { "#w": "warehouseId", "#i": "itemCode", "#l": "lotCode" },
      ExpressionAttributeValues: { ":w": warehouseId, ":i": itemCode, ":l": lotCode },
    }));
    return result.Items?.[0] || null;
  }
}

const repository = new InventoryRepository();

async function seedIfEmpty() {
  try {
    const items = await repository.findAll();
    if (items.length === 0) {
      await repository.insert({ id: "inv-1", warehouseId: "wh-1", itemCode: "CLAM-001", itemName: "Frozen Clam Meat", lotCode: "LOT-001", quantity: 1000, availableQuantity: 1000, reservedQuantity: 0, unit: "kg", status: "available", note: "Initial stock", createdAt: new Date().toISOString(), updatedAt: null });
    }
  } catch(e) {}
}
seedIfEmpty();

module.exports = {
  findAll: () => repository.findAll(),
  findById: (id) => repository.findById(id),
  findDuplicate: (params) => repository.findDuplicate(params),
  insert: (data) => repository.insert(data),
  updateById: (id, payload) => repository.updateById(id, payload),
  deleteById: (id) => repository.deleteById(id),
};