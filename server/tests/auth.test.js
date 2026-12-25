import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { agent, api, as, emails, password, pool, resetDatabase } from "./setup.js";

before(resetDatabase);
after(() => pool.end());

const xhr = { "X-Requested-With": "XMLHttpRequest" };
const login = (client, email, secret = password) =>
  client.post("/api/auth/login").send({ email, password: secret });

test("register creates an unverified farmer and never returns the password", async () => {
  const body = {
    name: "New Farmer",
    email: "new@example.com",
    password: "Strong-pass-1",
    confirmPassword: "Strong-pass-1",
  };

  const res = await api.post("/api/auth/register").send(body);

  assert.equal(res.status, 201);
  assert.equal(res.body.user.role, "user");
  assert.ok(!JSON.stringify(res.body).includes("hashed_password"));
  assert.equal((await login(api, body.email, body.password)).body.code, "EMAIL_NOT_VERIFIED");
  assert.equal((await api.post("/api/auth/register").send(body)).status, 409);
});

test("register rejects a role sent by the client", async () => {
  const res = await api.post("/api/auth/register").send({
    name: "Sneaky",
    email: "sneaky@example.com",
    password: "Strong-pass-1",
    confirmPassword: "Strong-pass-1",
    role: "admin",
  });
  const { rows } = await pool.query("SELECT role FROM users WHERE email = 'sneaky@example.com'");

  assert.ok(res.status === 400 || rows[0].role === "user");
});

test("a wrong password and an unknown email get the same answer", async () => {
  const wrong = await login(api, emails.ahmad, "wrong-password-1");
  const unknown = await login(api, "nobody@example.com", "wrong-password-1");

  assert.equal(wrong.status, 401);
  assert.deepEqual([unknown.status, unknown.body], [wrong.status, wrong.body]);
});

test("unverified and deactivated accounts can't log in", async () => {
  assert.equal((await login(api, emails.unverified)).body.code, "EMAIL_NOT_VERIFIED");
  assert.equal((await login(api, emails.inactive)).body.code, "ACCOUNT_DEACTIVATED");
});

test("a refresh token works once, then the old one is rejected", async () => {
  const client = agent();
  const cookie = (await login(client, emails.sara)).headers["set-cookie"][0].split(";")[0];

  const first = await api.post("/api/auth/refresh").set(xhr).set("Cookie", cookie);
  const reused = await api.post("/api/auth/refresh").set(xhr).set("Cookie", cookie);

  assert.equal(first.status, 200);
  assert.ok(first.body.accessTokens);
  assert.equal(reused.status, 401);
});

test("logging out ends the refresh session", async () => {
  const client = agent();
  const cookie = (await login(client, emails.sara)).headers["set-cookie"][0].split(";")[0];

  await api.post("/api/auth/logout").set(xhr).set("Cookie", cookie);

  assert.equal((await api.post("/api/auth/refresh").set(xhr).set("Cookie", cookie)).status, 401);
});

test("refresh needs the CSRF header and an allowed origin", async () => {
  assert.equal((await api.post("/api/auth/refresh")).status, 403);
  assert.equal(
    (await api.post("/api/auth/refresh").set(xhr).set("Origin", "https://evil.example")).status,
    403,
  );
});

test("deactivating an account blocks its open session", async () => {
  const headers = await as("omar");

  assert.equal((await api.get("/api/auth/me").set(headers)).status, 200);
  await pool.query("UPDATE users SET is_active = FALSE WHERE email = $1", [emails.omar]);
  assert.equal((await api.get("/api/auth/me").set(headers)).status, 403);
});

test("the demo shows the farmer's pages but can't change anything", async () => {
  const res = await api.post("/api/auth/demo");
  const headers = { Authorization: `Bearer ${res.body.accessTokens}` };

  assert.equal(res.status, 200);
  assert.equal(res.body.user.role, "user");
  assert.equal((await api.get("/api/dashboard/user").set(headers)).status, 200);
  assert.equal((await api.get("/api/requests").set(headers)).status, 200);
  assert.equal((await api.get("/api/users/Users").set(headers)).status, 403);

  for (const [method, url] of [
    ["post", "/api/requests"],
    ["put", "/api/users/changePassword"],
    ["patch", "/api/requests/1/cancel"],
    ["delete", "/api/feedback/1"],
  ]) {
    const change = await api[method](url).set(headers);
    assert.deepEqual([change.status, change.body.code], [403, "DEMO_READ_ONLY"], url);
  }
});

test("the demo gets no refresh cookie and is off if the account isn't a farmer", async () => {
  const res = await api.post("/api/auth/demo");
  assert.ok(!(res.headers["set-cookie"] ?? []).some((cookie) => /refreshTokens=[^;]/.test(cookie)));

  await pool.query("UPDATE users SET role = 'admin' WHERE email = $1", [emails.ahmad]);
  assert.equal((await api.post("/api/auth/demo")).status, 404);
  await pool.query("UPDATE users SET role = 'user' WHERE email = $1", [emails.ahmad]);
});
