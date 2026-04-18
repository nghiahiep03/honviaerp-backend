const controller = require("./raw-lot.controller");

module.exports = async (req, res) => {
  return controller(req, res);
};