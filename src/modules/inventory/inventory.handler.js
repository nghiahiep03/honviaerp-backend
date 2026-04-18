const controller = require("./inventory.controller");

module.exports = async (req, res) => {
  return controller(req, res);
};