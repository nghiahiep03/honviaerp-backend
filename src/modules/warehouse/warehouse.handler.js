const controller = require("./warehouse.controller");

module.exports = async (req, res) => {
  return controller(req, res);
};