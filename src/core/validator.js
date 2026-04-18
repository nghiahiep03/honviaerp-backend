// ─── BASIC ───────────────────────────────────────────────────────────────────

function required(value, fieldName) {
  if (value === undefined || value === null || value === "") {
    return `${fieldName} is required`;
  }
  return null;
}

function minLength(value, min, fieldName) {
  if (!value || value.length < min) {
    return `${fieldName} must be at least ${min} characters`;
  }
  return null;
}

function maxLength(value, max, fieldName) {
  if (value && value.length > max) {
    return `${fieldName} must be at most ${max} characters`;
  }
  return null;
}

// ─── TYPE ────────────────────────────────────────────────────────────────────

function isEmail(value) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value);
}

function isNumber(value, fieldName) {
  if (value === undefined || value === null || value === "") return null;
  if (Number.isNaN(Number(value))) {
    return `${fieldName} must be a number`;
  }
  return null;
}

function isInteger(value, fieldName) {
  if (value === undefined || value === null || value === "") return null;
  if (!Number.isInteger(Number(value))) {
    return `${fieldName} must be an integer`;
  }
  return null;
}

function isBoolean(value, fieldName) {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value !== "boolean" && value !== "true" && value !== "false") {
    return `${fieldName} must be a boolean`;
  }
  return null;
}

function isUUID(value, fieldName) {
  if (value === undefined || value === null || value === "") return null;
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(value)) {
    return `${fieldName} must be a valid UUID`;
  }
  return null;
}

function isISODate(value, fieldName) {
  if (value === undefined || value === null || value === "") return null;
  const date = new Date(value);
  if (isNaN(date.getTime())) {
    return `${fieldName} must be a valid date`;
  }
  return null;
}

// ─── NUMBER RANGE ────────────────────────────────────────────────────────────

function minValue(value, min, fieldName) {
  if (value === undefined || value === null || value === "") return null;
  if (Number(value) < min) {
    return `${fieldName} must be at least ${min}`;
  }
  return null;
}

function maxValue(value, max, fieldName) {
  if (value === undefined || value === null || value === "") return null;
  if (Number(value) > max) {
    return `${fieldName} must be at most ${max}`;
  }
  return null;
}

function positiveNumber(value, fieldName) {
  if (value === undefined || value === null || value === "") return null;
  if (Number(value) <= 0) {
    return `${fieldName} must be greater than 0`;
  }
  return null;
}

function nonNegativeNumber(value, fieldName) {
  if (value === undefined || value === null || value === "") return null;
  if (Number(value) < 0) {
    return `${fieldName} must be greater than or equal to 0`;
  }
  return null;
}

// ─── ENUM ────────────────────────────────────────────────────────────────────

function isEnum(value, allowedValues, fieldName) {
  if (value === undefined || value === null || value === "") return null;
  if (!allowedValues.includes(value)) {
    return `${fieldName} must be one of: ${allowedValues.join(", ")}`;
  }
  return null;
}

// ─── STOCK ───────────────────────────────────────────────────────────────────

function sufficientStock(available, requested, fieldName = "Quantity") {
  if (Number(available) < Number(requested)) {
    return `${fieldName} exceeds available stock (available: ${available}, requested: ${requested})`;
  }
  return null;
}

// ─── STRING FORMAT ───────────────────────────────────────────────────────────

function noSpecialChars(value, fieldName) {
  if (value === undefined || value === null || value === "") return null;
  const regex = /^[a-zA-Z0-9-_]+$/;
  if (!regex.test(value)) {
    return `${fieldName} must only contain letters, numbers, hyphens, and underscores`;
  }
  return null;
}

function isPhoneNumber(value, fieldName) {
  if (value === undefined || value === null || value === "") return null;
  const phoneRegex = /^[0-9+\-\s()]{7,20}$/;
  if (!phoneRegex.test(value)) {
    return `${fieldName} must be a valid phone number`;
  }
  return null;
}

// ─── CORE ────────────────────────────────────────────────────────────────────

function validateFields(errors = []) {
  const firstError = errors.find((e) => e !== null);
  return firstError || null;
}

module.exports = {
  // basic
  required,
  minLength,
  maxLength,

  // type
  isEmail,
  isNumber,
  isInteger,
  isBoolean,
  isUUID,
  isISODate,

  // number range
  minValue,
  maxValue,
  positiveNumber,
  nonNegativeNumber,

  // enum
  isEnum,

  // stock
  sufficientStock,

  // string format
  noSpecialChars,
  isPhoneNumber,

  // core
  validateFields,
};