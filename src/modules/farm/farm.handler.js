const controller = require("./farm.controller");

module.exports = async (req, res) => {
  return controller(req, res);
};