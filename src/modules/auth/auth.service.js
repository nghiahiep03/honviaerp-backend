const authRepository = require("./auth.repository");
const { generateAccessToken } = require("../../core/auth");

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt,
  };
}

async function login(data) {
  const user = await authRepository.findByEmail(data.email);

  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // so sánh password — sau này thay bằng bcrypt.compare
  if (user.password !== data.password) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  if (!user.isActive) {
    const error = new Error("Account is inactive");
    error.statusCode = 403;
    throw error;
  }

  // tạo JWT thật
  const accessToken = generateAccessToken({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  });

  return {
    accessToken,
    tokenType: "Bearer",
    expiresIn: "7d",
    user: sanitizeUser(user),
  };
}

async function me(userId) {
  const user = await authRepository.findById(userId);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 401;
    throw error;
  }

  return sanitizeUser(user);
}

module.exports = {
  login,
  me,
};