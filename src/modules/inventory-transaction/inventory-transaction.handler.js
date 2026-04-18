const controller = require("./inventory-transaction.controller");

module.exports = async (req, res) => {
  return controller(req, res);
};