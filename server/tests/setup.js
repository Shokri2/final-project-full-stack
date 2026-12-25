import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import request from "supertest";

const url = process.env.TEST_DATABASE_URL;

// The tests empty the database, so they refuse to run on anything else
if (!url || !new URL(url).pathname.includes("test")) {
  throw new Error("Set TEST_DATABASE_URL to a database whose name contains 'test'.");
}

const env = {
  NODE_ENV: "test",
  DB_URL: url,
  DATABASE_URL: url,
  ACCESS_JWT_SECRET: "test-access-secret",
  REFRESH_JWT_SECRET: "test-refresh-secret",
  CLIENT_URL: "http://localhost:5173",
  SEED_PASSWORD: "Seed-password-1",
  SMTP_HOST: "",
};

Object.assign(process.env, env);

const { default: app } = await import("../index.js");
export const { pool } = await import("../src/config/db.js");

export const password = env.SEED_PASSWORD;
export const agent = () => request.agent(app);
export const api = request(app);

const root = fileURLToPath(new URL("..", import.meta.url));
const run = (...args) => execFileSync(process.execPath, args, { cwd: root, env: process.env, stdio: "pipe" });

// Builds the schema with the real migrations and fills it with the demo data
export const resetDatabase = async () => {
  await pool.query("DROP SCHEMA public CASCADE; CREATE SCHEMA public;");
  run("node_modules/node-pg-migrate/bin/node-pg-migrate.js", "up");
  run("seeds/seed.js");
};

export const emails = {
  admin: "admin@alhasad.test",
  lina: "lina.agronomist@alhasad.test",
  omar: "omar.agronomist@alhasad.test",
  ahmad: "ahmad.farmer@alhasad.test",
  sara: "sara.farmer@alhasad.test",
  unverified: "nour.unverified@alhasad.test",
  inactive: "khaled.inactive@alhasad.test",
};

const headers = {};

export const as = async (name) => {
  if (!headers[name]) {
    const res = await api.post("/api/auth/login").send({ email: emails[name], password });
    headers[name] = { Authorization: `Bearer ${res.body.accessTokens}` };
  }

  return headers[name];
};

export const idOf = async (email) =>
  (await pool.query("SELECT id FROM users WHERE email = $1", [email])).rows[0].id;
