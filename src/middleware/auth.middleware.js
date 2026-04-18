const { authenticate } = require("../core/auth");

function requireAuth(req) {
  const user = authenticate(req);
  req.user = user;
  return user;
}

module.exports = {
  requireAuth,
};