const {
  required,
  minLength,
  maxLength,
  isNumber,
  positiveNumber,
  nonNegativeNumber,
  isEnum,
  isEmail,
  isISODate,
  isUUID,
  noSpecialChars,
  sufficientStock,
  validateFields,
} = require("../src/core/validator");

describe("Validator", () => {
  // ─── required ───────────────────────────────────────────────────────────────
  describe("required", () => {
    it("returns null when value is provided", () => {
      expect(required("abc", "Field")).toBeNull();
    });

    it("returns error when value is empty string", () => {
      expect(required("", "Field")).toBe("Field is required");
    });

    it("returns error when value is null", () => {
      expect(required(null, "Field")).toBe("Field is required");
    });

    it("returns error when value is undefined", () => {
      expect(required(undefined, "Field")).toBe("Field is required");
    });
  });

  // ─── minLength ──────────────────────────────────────────────────────────────
  describe("minLength", () => {
    it("returns null when value meets min length", () => {
      expect(minLength("abc", 2, "Field")).toBeNull();
    });

    it("returns error when value is too short", () => {
      expect(minLength("a", 2, "Field")).toBe("Field must be at least 2 characters");
    });
  });

  // ─── maxLength ──────────────────────────────────────────────────────────────
  describe("maxLength", () => {
    it("returns null when value is within max length", () => {
      expect(maxLength("abc", 10, "Field")).toBeNull();
    });

    it("returns error when value exceeds max length", () => {
      expect(maxLength("abcdefgh", 5, "Field")).toBe("Field must be at most 5 characters");
    });
  });

  // ─── isNumber ───────────────────────────────────────────────────────────────
  describe("isNumber", () => {
    it("returns null for valid number", () => {
      expect(isNumber(100, "Field")).toBeNull();
      expect(isNumber("100", "Field")).toBeNull();
    });

    it("returns error for non-number", () => {
      expect(isNumber("abc", "Field")).toBe("Field must be a number");
    });

    it("returns null for undefined", () => {
      expect(isNumber(undefined, "Field")).toBeNull();
    });
  });

  // ─── positiveNumber ─────────────────────────────────────────────────────────
  describe("positiveNumber", () => {
    it("returns null for positive number", () => {
      expect(positiveNumber(1, "Field")).toBeNull();
    });

    it("returns error for zero", () => {
      expect(positiveNumber(0, "Field")).toBe("Field must be greater than 0");
    });

    it("returns error for negative number", () => {
      expect(positiveNumber(-1, "Field")).toBe("Field must be greater than 0");
    });
  });

  // ─── nonNegativeNumber ──────────────────────────────────────────────────────
  describe("nonNegativeNumber", () => {
    it("returns null for zero", () => {
      expect(nonNegativeNumber(0, "Field")).toBeNull();
    });

    it("returns null for positive number", () => {
      expect(nonNegativeNumber(10, "Field")).toBeNull();
    });

    it("returns error for negative number", () => {
      expect(nonNegativeNumber(-1, "Field")).toBe(
        "Field must be greater than or equal to 0"
      );
    });
  });

  // ─── isEnum ─────────────────────────────────────────────────────────────────
  describe("isEnum", () => {
    it("returns null for valid enum value", () => {
      expect(isEnum("admin", ["admin", "user"], "Role")).toBeNull();
    });

    it("returns error for invalid enum value", () => {
      expect(isEnum("superuser", ["admin", "user"], "Role")).toBe(
        "Role must be one of: admin, user"
      );
    });

    it("returns null for undefined", () => {
      expect(isEnum(undefined, ["admin", "user"], "Role")).toBeNull();
    });
  });

  // ─── isEmail ────────────────────────────────────────────────────────────────
  describe("isEmail", () => {
    it("returns true for valid email", () => {
      expect(isEmail("test@example.com")).toBe(true);
    });

    it("returns false for invalid email", () => {
      expect(isEmail("not-an-email")).toBe(false);
    });
  });

  // ─── isISODate ──────────────────────────────────────────────────────────────
  describe("isISODate", () => {
    it("returns null for valid date", () => {
      expect(isISODate("2026-04-18", "Date")).toBeNull();
    });

    it("returns error for invalid date", () => {
      expect(isISODate("not-a-date", "Date")).toBe("Date must be a valid date");
    });
  });

  // ─── isUUID ─────────────────────────────────────────────────────────────────
  describe("isUUID", () => {
    it("returns null for valid UUID", () => {
      expect(isUUID("550e8400-e29b-41d4-a716-446655440000", "ID")).toBeNull();
    });

    it("returns error for invalid UUID", () => {
      expect(isUUID("not-a-uuid", "ID")).toBe("ID must be a valid UUID");
    });
  });

  // ─── noSpecialChars ─────────────────────────────────────────────────────────
  describe("noSpecialChars", () => {
    it("returns null for valid string", () => {
      expect(noSpecialChars("RAWLOT-001", "Code")).toBeNull();
    });

    it("returns error for string with special chars", () => {
      expect(noSpecialChars("RAW LOT@001", "Code")).toBe(
        "Code must only contain letters, numbers, hyphens, and underscores"
      );
    });
  });

  // ─── sufficientStock ────────────────────────────────────────────────────────
  describe("sufficientStock", () => {
    it("returns null when stock is sufficient", () => {
      expect(sufficientStock(100, 50)).toBeNull();
    });

    it("returns null when stock equals requested", () => {
      expect(sufficientStock(100, 100)).toBeNull();
    });

    it("returns error when stock is insufficient", () => {
      expect(sufficientStock(50, 100)).toBe(
        "Quantity exceeds available stock (available: 50, requested: 100)"
      );
    });
  });

  // ─── validateFields ─────────────────────────────────────────────────────────
  describe("validateFields", () => {
    it("returns null when all fields are valid", () => {
      expect(validateFields([null, null, null])).toBeNull();
    });

    it("returns first error", () => {
      expect(validateFields([null, "Error 1", "Error 2"])).toBe("Error 1");
    });
  });
});