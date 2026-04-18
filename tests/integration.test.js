const request = require("supertest");
const server = require("../src/app");
const ADMIN_TOKEN = "dev-admin-token";
const USER_TOKEN = "dev-user-token";
beforeAll(() => {
  process.env.NODE_ENV = "development";
});
afterAll((done) => {
  if (server.listening) {
    server.close(done);
  } else {
    done();
  }
});

// ─── HEALTH ──────────────────────────────────────────────────────────────────
describe("GET /health", () => {
  it("returns 200 with status ok", async () => {
    const res = await request(server).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe("ok");
  });
});

// ─── AUTH ────────────────────────────────────────────────────────────────────
describe("POST /auth/login", () => {
  it("returns token for valid credentials", async () => {
    const res = await request(server).post("/auth/login").send({
      email: "admin@honvia.com",
      password: "123456",
    });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.accessToken).toBeDefined();
    expect(res.body.data.tokenType).toBe("Bearer");
  });

  it("returns 400 for missing email", async () => {
    const res = await request(server).post("/auth/login").send({
      password: "123456",
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("returns 401 for wrong password", async () => {
    const res = await request(server).post("/auth/login").send({
      email: "admin@honvia.com",
      password: "wrongpassword",
    });
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it("returns 400 for invalid email format", async () => {
    const res = await request(server).post("/auth/login").send({
      email: "not-an-email",
      password: "123456",
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});

describe("GET /auth/me", () => {
  it("returns current user for valid token", async () => {
    const res = await request(server)
      .get("/auth/me")
      .set("Authorization", `Bearer ${ADMIN_TOKEN}`);
    expect(res.status).toBe(200);
    expect(res.body.data.role).toBe("admin");
  });

  it("returns 401 for missing token", async () => {
    const res = await request(server).get("/auth/me");
    expect(res.status).toBe(401);
  });
});

// ─── TRACE EVENTS ────────────────────────────────────────────────────────────
describe("GET /trace-events", () => {
  it("returns 200 with empty array initially", async () => {
    const res = await request(server)
      .get("/trace-events")
      .set("Authorization", `Bearer ${ADMIN_TOKEN}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it("returns 401 without token", async () => {
    const res = await request(server).get("/trace-events");
    expect(res.status).toBe(401);
  });
});

describe("POST /trace-events", () => {
  it("creates a trace event successfully", async () => {
    const res = await request(server)
      .post("/trace-events")
      .set("Authorization", `Bearer ${ADMIN_TOKEN}`)
      .send({
        eventType: "harvest",
        entityType: "raw-lot",
        entityId: "rawlot-1",
        lotCode: "RAWLOT-001",
        quantity: 100,
        unit: "kg",
      });
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.eventType).toBe("harvest");
    expect(res.body.data.lotCode).toBe("RAWLOT-001");
  });

  it("returns 400 for missing eventType", async () => {
    const res = await request(server)
      .post("/trace-events")
      .set("Authorization", `Bearer ${ADMIN_TOKEN}`)
      .send({
        entityType: "raw-lot",
        entityId: "rawlot-1",
        lotCode: "RAWLOT-001",
      });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("returns 400 for invalid eventType", async () => {
    const res = await request(server)
      .post("/trace-events")
      .set("Authorization", `Bearer ${ADMIN_TOKEN}`)
      .send({
        eventType: "invalid-type",
        entityType: "raw-lot",
        entityId: "rawlot-1",
        lotCode: "RAWLOT-001",
      });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("returns 403 for user role", async () => {
    const res = await request(server)
      .post("/trace-events")
      .set("Authorization", `Bearer ${USER_TOKEN}`)
      .send({
        eventType: "harvest",
        entityType: "raw-lot",
        entityId: "rawlot-1",
        lotCode: "RAWLOT-001",
      });
    expect(res.status).toBe(403);
  });
});

// ─── RAW LOTS ─────────────────────────────────────────────────────────────────
describe("GET /raw-lots", () => {
  it("returns 200 with raw lots list", async () => {
    const res = await request(server)
      .get("/raw-lots")
      .set("Authorization", `Bearer ${ADMIN_TOKEN}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});

// ─── NOT FOUND ───────────────────────────────────────────────────────────────
describe("Unknown routes", () => {
  it("returns 404 for unknown route", async () => {
    const res = await request(server).get("/unknown-route");
    expect(res.status).toBe(404);
  });
});