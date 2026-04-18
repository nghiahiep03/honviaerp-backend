const { DynamoDBDocumentClient } = require("@aws-sdk/lib-dynamodb");
const { dynamoDbClient } = require("../../config/aws");

const dynamoDbDocClient = DynamoDBDocumentClient.from(dynamoDbClient, {
  marshallOptions: {
    removeUndefinedValues: true,
    convertClassInstanceToMap: true,
  },
  unmarshallOptions: {
    wrapNumbers: false,
  },
});

module.exports = dynamoDbDocClient;