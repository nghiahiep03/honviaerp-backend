const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { S3Client } = require("@aws-sdk/client-s3");

const env = require("./env");

function buildAwsConfig() {
  const awsConfig = {
    region: env.aws.region,
  };

  if (env.aws.accessKeyId && env.aws.secretAccessKey) {
    awsConfig.credentials = {
      accessKeyId: env.aws.accessKeyId,
      secretAccessKey: env.aws.secretAccessKey,
    };

    if (env.aws.sessionToken) {
      awsConfig.credentials.sessionToken = env.aws.sessionToken;
    }
  }

  return awsConfig;
}

const awsConfig = buildAwsConfig();

const dynamoDbClient = new DynamoDBClient(awsConfig);
const s3Client = new S3Client(awsConfig);

module.exports = {
  awsConfig,
  dynamoDbClient,
  s3Client,
};