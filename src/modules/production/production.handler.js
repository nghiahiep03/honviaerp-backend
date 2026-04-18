const controller = require("./production.controller");

module.exports = async (req, res) => {
  return controller(req, res);
};