const accountController = require("./account.controller");

async function accountHandler(req, res) {
  return accountController(req, res);
}

module.exports = accountHandler;