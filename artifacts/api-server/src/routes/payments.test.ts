import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach, vi } from "vitest";
import type { AddressInfo } from "node:net";
import type { Server } from "node:http";

// Mock the database before importing anything that pulls in the pool.
vi.mock("@workspace/db", () => ({ pool: { query: vi.fn() } }));

import express from "express";
import { pool } from "@workspace/db";
import { PLANS } from "@workspace/premium";
import { signToken } from "../middlewares/auth";
import paymentsRouter from "./payments";

const mockQuery = pool.query as unknown as ReturnType<typeof vi.fn>;

// Configurable per-test database responses, dispatched by the SQL text.
let userRow: { role: string; premium_plan: string | null; premium_expires_at: unknown } | null;
let couponRows: Array<{ id: number; discount_percent: number; used_by: number | null }>;

let server: Server;
let baseUrl: string;

const token = signToken({
  userId: 7,
  email: "student@example.com",
  role: "user",
  name: "Student",
  xp: 0,
  level: 1,
  streak: 0,
});

async function call(
  method: string,
  path: string,
  opts: { token?: string; body?: unknown } = {},
) {
  const headers: Record<string, string> = {};
  if (opts.body !== undefined) headers["content-type"] = "application/json";
  if (opts.token) headers.authorization = `Bearer ${opts.token}`;
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
  });
  const json = (await res.json().catch(() => null)) as any;
  return { status: res.status, json };
}

beforeAll(async () => {
  const app = express();
  app.use(express.json());
  // Provide a no-op logger so route error handlers don't blow up under test.
  app.use((req, _res, next) => {
    (req as unknown as { log: unknown }).log = { error: () => {}, info: () => {}, warn: () => {} };
    next();
  });
  app.use("/api", paymentsRouter);

  server = app.listen(0);
  await new Promise<void>((resolve) => server.once("listening", resolve));
  const { port } = server.address() as AddressInfo;
  baseUrl = `http://127.0.0.1:${port}`;
});

afterAll(() => {
  server.close();
});

beforeEach(() => {
  userRow = null;
  couponRows = [];
  // Ensure providers report as not-configured for deterministic checkout output.
  vi.stubEnv("STRIPE_SECRET_KEY", "");
  vi.stubEnv("PAYMOB_API_KEY", "");
  mockQuery.mockReset();
  mockQuery.mockImplementation((sql: string) => {
    if (sql.includes("FROM users")) {
      return Promise.resolve({ rows: userRow ? [userRow] : [] });
    }
    if (sql.includes("discount_codes")) {
      return Promise.resolve({ rows: couponRows });
    }
    return Promise.resolve({ rows: [] });
  });
});

afterEach(() => {
  vi.unstubAllEnvs();
});

/** Assert the route never mutated coupon/user data (purely read-only). */
function expectNoWrites() {
  for (const callArgs of mockQuery.mock.calls) {
    const sql = String(callArgs[0]).toUpperCase();
    expect(sql).not.toMatch(/\b(UPDATE|DELETE|INSERT)\b/);
  }
}

/* ── GET /payments/plans ─────────────────────────────────────────────────── */

describe("GET /payments/plans", () => {
  it("returns the purchasable plans without requiring auth", async () => {
    const { status, json } = await call("GET", "/api/payments/plans");
    expect(status).toBe(200);
    expect(json.plans).toEqual(Object.values(PLANS));
  });
});

/* ── GET /payments/providers ─────────────────────────────────────────────── */

describe("GET /payments/providers", () => {
  it("lists providers as coming_soon when no keys are configured", async () => {
    const { status, json } = await call("GET", "/api/payments/providers");
    expect(status).toBe(200);
    expect(json.providers.map((p: { id: string }) => p.id).sort()).toEqual(["paymob", "stripe"]);
    for (const p of json.providers) {
      expect(p.configured).toBe(false);
      expect(p.availability).toBe("coming_soon");
    }
  });
});

/* ── GET /payments/status ────────────────────────────────────────────────── */

describe("GET /payments/status", () => {
  it("requires authentication", async () => {
    const { status } = await call("GET", "/api/payments/status");
    expect(status).toBe(401);
  });

  it("returns a non-premium status for a free user", async () => {
    userRow = { role: "user", premium_plan: null, premium_expires_at: null };
    const { status, json } = await call("GET", "/api/payments/status", { token });
    expect(status).toBe(200);
    expect(json.isPremium).toBe(false);
  });

  it("returns premium for an active monthly subscriber", async () => {
    userRow = {
      role: "user",
      premium_plan: "monthly",
      premium_expires_at: new Date(Date.now() + 7 * 86_400_000).toISOString(),
    };
    const { status, json } = await call("GET", "/api/payments/status", { token });
    expect(status).toBe(200);
    expect(json.isPremium).toBe(true);
    expect(json.plan).toBe("monthly");
  });
});

/* ── POST /payments/validate-coupon ──────────────────────────────────────── */

describe("POST /payments/validate-coupon", () => {
  it("requires authentication", async () => {
    const { status } = await call("POST", "/api/payments/validate-coupon", { body: { code: "X" } });
    expect(status).toBe(401);
  });

  it("rejects a missing code", async () => {
    const { status, json } = await call("POST", "/api/payments/validate-coupon", { token, body: {} });
    expect(status).toBe(400);
    expect(json.error).toBe("code_required");
  });

  it("returns 404 for an unknown code", async () => {
    couponRows = [];
    const { status, json } = await call("POST", "/api/payments/validate-coupon", {
      token,
      body: { code: "EASYA50NOPE", plan: "monthly" },
    });
    expect(status).toBe(404);
    expect(json.error).toBe("invalid_code");
    expectNoWrites();
  });

  it("returns 409 for an already-used code", async () => {
    couponRows = [{ id: 1, discount_percent: 50, used_by: 99 }];
    const { status, json } = await call("POST", "/api/payments/validate-coupon", {
      token,
      body: { code: "EASYA50USED", plan: "monthly" },
    });
    expect(status).toBe(409);
    expect(json.error).toBe("code_already_used");
    expectNoWrites();
  });

  it("validates a good coupon non-consumingly and returns a price preview", async () => {
    couponRows = [{ id: 5, discount_percent: 50, used_by: null }];
    const { status, json } = await call("POST", "/api/payments/validate-coupon", {
      token,
      body: { code: " easya50abcdef ", plan: "monthly" },
    });
    expect(status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.code).toBe("EASYA50ABCDEF");
    expect(json.discount_percent).toBe(50);
    expect(json.plan).toBe("monthly");
    expect(json.preview.couponApplied).toBe(true);
    expect(json.preview.discountPercent).toBe(50);
    expectNoWrites();
  });

  it("rejects an otherwise-valid coupon on a non-eligible (yearly) plan", async () => {
    couponRows = [{ id: 5, discount_percent: 50, used_by: null }];
    const { status, json } = await call("POST", "/api/payments/validate-coupon", {
      token,
      body: { code: "EASYA50ABCDEF", plan: "yearly" },
    });
    expect(status).toBe(409);
    expect(json.error).toBe("not_eligible_for_plan");
    expectNoWrites();
  });
});

/* ── POST /payments/checkout ─────────────────────────────────────────────── */

describe("POST /payments/checkout", () => {
  it("requires authentication", async () => {
    const { status } = await call("POST", "/api/payments/checkout", {
      body: { plan: "monthly", provider: "stripe" },
    });
    expect(status).toBe(401);
  });

  it("rejects an invalid plan", async () => {
    const { status, json } = await call("POST", "/api/payments/checkout", {
      token,
      body: { plan: "platinum", provider: "stripe" },
    });
    expect(status).toBe(400);
    expect(json.error).toBe("invalid_plan");
  });

  it("rejects an invalid provider", async () => {
    const { status, json } = await call("POST", "/api/payments/checkout", {
      token,
      body: { plan: "monthly", provider: "bitcoin" },
    });
    expect(status).toBe(400);
    expect(json.error).toBe("invalid_provider");
  });

  it("blocks an already-premium user from checking out again", async () => {
    userRow = {
      role: "user",
      premium_plan: "monthly",
      premium_expires_at: new Date(Date.now() + 7 * 86_400_000).toISOString(),
    };
    const { status, json } = await call("POST", "/api/payments/checkout", {
      token,
      body: { plan: "monthly", provider: "stripe" },
    });
    expect(status).toBe(409);
    expect(json.error).toBe("already_premium");
    expect(json.status.isPremium).toBe(true);
  });

  it("routes to the chosen provider and returns not_configured + preview when no keys exist", async () => {
    userRow = { role: "user", premium_plan: null, premium_expires_at: null };
    const { status, json } = await call("POST", "/api/payments/checkout", {
      token,
      body: { plan: "monthly", provider: "stripe" },
    });
    expect(status).toBe(200);
    expect(json.checkout).toMatchObject({ status: "not_configured", provider: "stripe" });
    expect(json.preview.plan).toBe("monthly");
    expect(json.preview.finalPrice).toBe(PLANS.monthly.price);
    expectNoWrites();
  });

  it("applies a valid coupon to the final price without consuming it", async () => {
    userRow = { role: "user", premium_plan: null, premium_expires_at: null };
    couponRows = [{ id: 5, discount_percent: 50, used_by: null }];
    const { status, json } = await call("POST", "/api/payments/checkout", {
      token,
      body: { plan: "monthly", provider: "paymob", couponCode: "EASYA50ABCDEF" },
    });
    expect(status).toBe(200);
    expect(json.checkout).toMatchObject({ status: "not_configured", provider: "paymob" });
    expect(json.preview.couponApplied).toBe(true);
    expect(json.preview.discountPercent).toBe(50);
    expectNoWrites();
  });

  it("returns 404 when checkout is given an unknown coupon", async () => {
    userRow = { role: "user", premium_plan: null, premium_expires_at: null };
    couponRows = [];
    const { status, json } = await call("POST", "/api/payments/checkout", {
      token,
      body: { plan: "monthly", provider: "stripe", couponCode: "EASYA50NOPE" },
    });
    expect(status).toBe(404);
    expect(json.error).toBe("invalid_code");
  });

  it("rejects a coupon on a non-eligible (yearly) plan at checkout", async () => {
    userRow = { role: "user", premium_plan: null, premium_expires_at: null };
    couponRows = [{ id: 5, discount_percent: 50, used_by: null }];
    const { status, json } = await call("POST", "/api/payments/checkout", {
      token,
      body: { plan: "yearly", provider: "stripe", couponCode: "EASYA50ABCDEF" },
    });
    expect(status).toBe(409);
    expect(json.error).toBe("not_eligible_for_plan");
  });
});
