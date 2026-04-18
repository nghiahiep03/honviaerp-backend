const traceController = require("./trace.controller");

async function traceHandler(req, res) {
  return traceController(req, res);
}

module.exports = traceHandler;