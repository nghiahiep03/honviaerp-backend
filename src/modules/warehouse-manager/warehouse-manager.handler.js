const controller = require("./warehouse-manager.controller");

module.exports = async (req, res) => {
  return controller(req, res);
};