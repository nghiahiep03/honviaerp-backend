const authController = require("./auth.controller");

async function authHandler(req, res) {
  return authController(req, res);
}

module.exports = authHandler;