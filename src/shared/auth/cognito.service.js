const { env } = require("../../config");
const logger = require("../../core/logger");

async function verifyCognitoToken(token) {
  if (!token) {
    throw new Error("Access token is required");
  }

  logger.info("Mock Cognito verify", {
    region: env.aws.region,
  });

  if (token === "dev-admin-token") {
    return {
      sub: "admin-1",
      email: "admin@honvia.com",
      role: "admin",
      name: "Admin",
    };
  }

  if (token === "dev-user-token") {
    return {
      sub: "user-1",
      email: "andy@gmail.com",
      role: "user",
      name: "Andy",
    };
  }

  throw new Error("Invalid Cognito token");
}

module.exports = {
  verifyCognitoToken,
};