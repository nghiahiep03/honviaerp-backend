const { validateCreateTraceEvent } = require("../../src/modules/trace-event/trace-event.validator");

describe("TraceEvent Validator", () => {
  const validData = {
    eventType: "harvest",
    entityType: "raw-lot",
    entityId: "rawlot-1",
    lotCode: "RAWLOT-001",
    quantity: 100,
    unit: "kg",
  };

  it("returns null for valid data", () => {
    expect(validateCreateTraceEvent(validData)).toBeNull();
  });

  it("returns error when eventType is missing", () => {
    const data = { ...validData, eventType: "" };
    expect(validateCreateTraceEvent(data)).toBe("Event type is required");
  });

  it("returns error when entityType is missing", () => {
    const data = { ...validData, entityType: "" };
    expect(validateCreateTraceEvent(data)).toBe("Entity type is required");
  });

  it("returns error when lotCode is missing", () => {
    const data = { ...validData, lotCode: "" };
    expect(validateCreateTraceEvent(data)).toBe("Lot code is required");
  });

  it("returns error for invalid eventType", () => {
    const data = { ...validData, eventType: "invalid-type" };
    expect(validateCreateTraceEvent(data)).toContain("Event type must be one of");
  });

  it("returns error for invalid entityType", () => {
    const data = { ...validData, entityType: "invalid-entity" };
    expect(validateCreateTraceEvent(data)).toContain("Entity type must be one of");
  });

  it("returns error for negative quantity", () => {
    const data = { ...validData, quantity: -1 };
    expect(validateCreateTraceEvent(data)).toContain("Quantity");
  });

  it("returns error for non-number quantity", () => {
    const data = { ...validData, quantity: "abc" };
    expect(validateCreateTraceEvent(data)).toContain("Quantity");
  });

  it("returns null when quantity is undefined", () => {
    const data = { ...validData };
    delete data.quantity;
    expect(validateCreateTraceEvent(data)).toBeNull();
  });
});