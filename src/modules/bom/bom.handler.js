const controller = require("./bom.controller");

module.exports = async (req, res) => {
  return controller(req, res);
};