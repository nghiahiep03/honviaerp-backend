const {
  PutCommand,
  GetCommand,
  ScanCommand,
  UpdateCommand,
  DeleteCommand,
  QueryCommand,
} = require("@aws-sdk/lib-dynamodb");
const dynamoDbDocClient = require("./dynamodb.client");

class BaseRepository {
  constructor(tableName) {
    this.tableName = tableName;
    this.client = dynamoDbDocClient;
  }

  // ─── FIND ALL ───────────────────────────────────────────────────────────────
  async findAll() {
    const result = await this.client.send(
      new ScanCommand({ TableName: this.tableName })
    );
    return result.Items || [];
  }

  // ─── FIND BY ID ─────────────────────────────────────────────────────────────
  async findById(id) {
    const result = await this.client.send(
      new GetCommand({
        TableName: this.tableName,
        Key: { id },
      })
    );
    return result.Item || null;
  }

  // ─── FIND BY INDEX ──────────────────────────────────────────────────────────
  async findByIndex(indexName, keyName, keyValue) {
    const result = await this.client.send(
      new QueryCommand({
        TableName: this.tableName,
        IndexName: indexName,
        KeyConditionExpression: "#k = :v",
        ExpressionAttributeNames: { "#k": keyName },
        ExpressionAttributeValues: { ":v": keyValue },
      })
    );
    return result.Items || [];
  }

  async findOneByIndex(indexName, keyName, keyValue) {
    const items = await this.findByIndex(indexName, keyName, keyValue);
    return items[0] || null;
  }

  // ─── INSERT ─────────────────────────────────────────────────────────────────
  async insert(data) {
    await this.client.send(
      new PutCommand({
        TableName: this.tableName,
        Item: data,
      })
    );
    return data;
  }

  // ─── UPDATE ─────────────────────────────────────────────────────────────────
  async updateById(id, payload) {
    const timestamp = new Date().toISOString();
    const updates = { ...payload, updatedAt: timestamp };

    const keys = Object.keys(updates);
    if (keys.length === 0) return this.findById(id);

    const UpdateExpression =
      "SET " + keys.map((k, i) => `#k${i} = :v${i}`).join(", ");
    const ExpressionAttributeNames = Object.fromEntries(
      keys.map((k, i) => [`#k${i}`, k])
    );
    const ExpressionAttributeValues = Object.fromEntries(
      keys.map((k, i) => [`:v${i}`, updates[k]])
    );

    const result = await this.client.send(
      new UpdateCommand({
        TableName: this.tableName,
        Key: { id },
        UpdateExpression,
        ExpressionAttributeNames,
        ExpressionAttributeValues,
        ReturnValues: "ALL_NEW",
      })
    );

    return result.Attributes || null;
  }

  // ─── DELETE ─────────────────────────────────────────────────────────────────
  async deleteById(id) {
    const existed = await this.findById(id);
    if (!existed) return false;

    await this.client.send(
      new DeleteCommand({
        TableName: this.tableName,
        Key: { id },
      })
    );
    return true;
  }

  // ─── SCAN WITH FILTER ───────────────────────────────────────────────────────
  async findWhere(filterKey, filterValue) {
    const result = await this.client.send(
      new ScanCommand({
        TableName: this.tableName,
        FilterExpression: "#k = :v",
        ExpressionAttributeNames: { "#k": filterKey },
        ExpressionAttributeValues: { ":v": filterValue },
      })
    );
    return result.Items || [];
  }
}

module.exports = BaseRepository;