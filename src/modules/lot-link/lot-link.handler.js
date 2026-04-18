const controller = require("./lot-link.controller");

async function lotLinkHandler(req, res) {
  // Trường hợp controller export trực tiếp 1 function
  if (typeof controller === "function") {
    return controller(req, res);
  }

  // Trường hợp controller export object có method handle
  if (controller && typeof controller.handle === "function") {
    return controller.handle(req, res);
  }

  // Trường hợp controller export object có method controller
  if (controller && typeof controller.controller === "function") {
    return controller.controller(req, res);
  }

  // Trường hợp controller export default
  if (controller && typeof controller.default === "function") {
    return controller.default(req, res);
  }

  throw new Error(
    "lot-link.controller.js must export a function or an object with handle/controller method"
  );
}

module.exports = lotLinkHandler;