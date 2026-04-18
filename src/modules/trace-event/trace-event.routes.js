const controller = require("./trace-event.controller");

module.exports = async (req, res) => {
  return controller(req, res);
};