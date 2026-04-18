const {
  generateAccessToken,
  verifyAccessToken,
  hasRole,
  hasMinRole,
  hasPermission,
} = require("../../src/core/auth");

describe("Auth", () => {
  // ─── generateAccessToken + verifyAccessToken ────────────────────────────────
  describe("JWT", () => {
    it("generates and verifies a valid token", () => {
      const payload = { id: "user-1", name: "Test", role: "admin" };
      const token = generateAccessToken(payload);
      const decoded = verifyAccessToken(token);

      expect(decoded.id).toBe("user-1");
      expect(decoded.role).toBe("admin");
    });

    it("throws UnauthorizedError for invalid token", () => {
      expect(() => verifyAccessToken("invalid-token")).toThrow("Invalid token");
    });

    it("throws UnauthorizedError when token is empty", () => {
      expect(() => verifyAccessToken(null)).toThrow("Access token is required");
    });
  });

  // ─── dev tokens ─────────────────────────────────────────────────────────────
  describe("Dev tokens", () => {
    beforeEach(() => {
      process.env.NODE_ENV = "development";
    });

    it("accepts dev-admin-token in development", () => {
      const user = verifyAccessToken("dev-admin-token");
      expect(user.role).toBe("admin");
    });

    it("accepts dev-user-token in development", () => {
      const user = verifyAccessToken("dev-user-token");
      expect(user.role).toBe("user");
    });
  });

  // ─── hasRole ────────────────────────────────────────────────────────────────
  describe("hasRole", () => {
    it("returns true when user has allowed role", () => {
      expect(hasRole({ role: "admin" }, ["admin", "manager"])).toBe(true);
    });

    it("returns false when user does not have allowed role", () => {
      expect(hasRole({ role: "user" }, ["admin", "manager"])).toBe(false);
    });

    it("returns false when user is null", () => {
      expect(hasRole(null, ["admin"])).toBe(false);
    });
  });

  // ─── hasMinRole ─────────────────────────────────────────────────────────────
  describe("hasMinRole", () => {
    it("returns true when user role is above minimum", () => {
      expect(hasMinRole({ role: "admin" }, "user")).toBe(true);
    });

    it("returns true when user role equals minimum", () => {
      expect(hasMinRole({ role: "user" }, "user")).toBe(true);
    });

    it("returns false when user role is below minimum", () => {
      expect(hasMinRole({ role: "user" }, "admin")).toBe(false);
    });
  });

  // ─── hasPermission ──────────────────────────────────────────────────────────
  describe("hasPermission", () => {
    it("returns true for admin regardless of permissions", () => {
      expect(hasPermission({ role: "admin", permissions: [] }, "any:permission")).toBe(true);
    });

    it("returns true when user has specific permission", () => {
      expect(
        hasPermission({ role: "user", permissions: ["read:inventory"] }, "read:inventory")
      ).toBe(true);
    });

    it("returns false when user lacks permission", () => {
      expect(
        hasPermission({ role: "user", permissions: [] }, "delete:inventory")
      ).toBe(false);
    });
  });
});