const controller = require("./dashboard.controller");

module.exports = async (req, res) => {
  return controller(req, res);
};