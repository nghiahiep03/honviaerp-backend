require("dotenv").config();

function getEnv(key, defaultValue = "") {
  const value = process.env[key];
  return value !== undefined && value !== null && value !== ""
    ? value
    : defaultValue;
}

function getNumberEnv(key, defaultValue) {
  const value = process.env[key];
  if (value === undefined || value === null || value === "") {
    return defaultValue;
  }

  const parsed = Number(value);
  return Number.isNaN(parsed) ? defaultValue : parsed;
}

function getBooleanEnv(key, defaultValue = false) {
  const value = process.env[key];
  if (value === undefined || value === null || value === "") {
    return defaultValue;
  }

  return ["true", "1", "yes", "y"].includes(String(value).toLowerCase());
}

const env = {
  app: {
    name: getEnv("APP_NAME", "honvia-backend"),
    env: getEnv("NODE_ENV", "development"),
    port: getNumberEnv("PORT", 3000),
    apiPrefix: getEnv("API_PREFIX", "/api"),
    logLevel: getEnv("LOG_LEVEL", "info"),
  },

  aws: {
    region: getEnv("AWS_REGION", "ap-southeast-1"),
    accessKeyId: getEnv("AWS_ACCESS_KEY_ID", ""),
    secretAccessKey: getEnv("AWS_SECRET_ACCESS_KEY", ""),
    sessionToken: getEnv("AWS_SESSION_TOKEN", ""),
    s3Bucket: getEnv("AWS_S3_BUCKET", ""),
    dynamoTablePrefix: getEnv("DYNAMO_TABLE_PREFIX", "honvia"),
  },

  database: {
    mainTable: getEnv("DYNAMODB_MAIN_TABLE", "honvia-main"),
  },

  jwt: {
    secret: getEnv("JWT_SECRET", "change_this_secret_in_production"),
    expiresIn: getEnv("JWT_EXPIRES_IN", "7d"),
  },

  cors: {
    origin: getEnv("CORS_ORIGIN", "*"),
    credentials: getBooleanEnv("CORS_CREDENTIALS", true),
  },

  features: {
    enableRequestLog: getBooleanEnv("ENABLE_REQUEST_LOG", true),
  },
};

module.exports = env;