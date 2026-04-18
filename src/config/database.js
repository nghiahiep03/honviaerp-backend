const { DynamoDBDocumentClient } = require("@aws-sdk/lib-dynamodb");
const { dynamoDbClient } = require("./aws");
const env = require("./env");

const dynamoDbDocClient = DynamoDBDocumentClient.from(dynamoDbClient, {
  marshallOptions: {
    removeUndefinedValues: true,
    convertClassInstanceToMap: true,
  },
  unmarshallOptions: {
    wrapNumbers: false,
  },
});

function getTableName(tableName) {
  return `${env.aws.dynamoTablePrefix}-${tableName}`;
}

const tables = {
  main: env.database.mainTable,
  users: getTableName("users"),
  farms: getTableName("farms"),
  orders: getTableName("orders"),
  logs: getTableName("logs"),
};

module.exports = {
  dynamoDbDocClient,
  getTableName,
  tables,
};