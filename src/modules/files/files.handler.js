const controller = require("./files.controller");

module.exports = async (req, res) => {
  return controller(req, res);
};