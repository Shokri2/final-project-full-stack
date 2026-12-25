import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { api, as, emails, idOf, pool, resetDatabase } from "./setup.js";

before(resetDatabase);
after(() => pool.end());

const createRequest = async (farmer = "ahmad", crop = "Tomato") => {
  const { rows } = await pool.query("SELECT id FROM crops WHERE name = $1", [crop]);
  const res = await api
    .post("/api/requests")
    .set(await as(farmer))
    .send({
      crop_id: rows[0].id,
      title: "Leaves are curling",
      description: "The upper leaves started curling two days ago.",
    });

  assert.equal(res.status, 201);
  return res.body.request.id;
};

const act = async (user, id, action, body = {}) =>
  api.patch(`/api/requests/${id}/${action}`).set(await as(user)).send(body);

test("a request goes from pending to closed and every step is recorded", async () => {
  const id = await createRequest();
  const agronomist_id = await idOf(emails.lina);

  assert.equal((await act("admin", id, "assign", { agronomist_id })).status, 200);
  assert.equal((await act("lina", id, "start")).status, 200);
  assert.equal(
    (await act("lina", id, "answer", { response: "Water less often and check for aphids." })).status,
    200,
  );
  assert.equal((await act("ahmad", id, "close")).status, 200);

  const { rows } = await pool.query(
    "SELECT to_status FROM request_status_history WHERE request_id = $1 ORDER BY id",
    [id],
  );

  assert.deepEqual(
    rows.map((row) => row.to_status),
    ["pending", "assigned", "in_progress", "answered", "closed"],
  );
});

test("steps can't be skipped", async () => {
  const id = await createRequest();

  assert.equal((await act("ahmad", id, "close")).status, 409);
  await act("admin", id, "assign", { agronomist_id: await idOf(emails.lina) });
  assert.equal(
    (await act("lina", id, "answer", { response: "Answering before starting the work." })).status,
    409,
  );
  assert.equal((await act("ahmad", id, "cancel")).status, 409);
});

test("only a specialist in the crop's category can be assigned", async () => {
  const id = await createRequest();

  const wrongSpecialty = await act("admin", id, "assign", { agronomist_id: await idOf(emails.omar) });
  const notAgronomist = await act("admin", id, "assign", { agronomist_id: await idOf(emails.sara) });

  assert.deepEqual([wrongSpecialty.status, notAgronomist.status], [400, 400]);
});

test("a request is hidden from other farmers and unassigned agronomists", async () => {
  const id = await createRequest("ahmad");
  await act("admin", id, "assign", { agronomist_id: await idOf(emails.lina) });

  const view = async (user) => (await api.get(`/api/requests/${id}`).set(await as(user))).status;

  assert.deepEqual([await view("ahmad"), await view("lina"), await view("admin")], [200, 200, 200]);
  assert.deepEqual([await view("sara"), await view("omar")], [404, 404]);
  assert.equal((await api.get(`/api/requests/${id}`)).status, 401);
  assert.equal((await act("sara", id, "cancel")).status, 404);
});

test("each role is limited to its own actions", async () => {
  const id = await createRequest();
  const agronomist_id = await idOf(emails.lina);

  assert.equal((await act("ahmad", id, "assign", { agronomist_id })).status, 403);
  assert.equal((await act("lina", id, "assign", { agronomist_id })).status, 403);
  assert.equal((await act("admin", id, "start")).status, 403);
});

test("two cancellations at the same moment: one works, one is refused", async () => {
  const id = await createRequest();
  const results = await Promise.all([act("ahmad", id, "cancel"), act("ahmad", id, "cancel")]);

  assert.deepEqual(results.map((res) => res.status).sort(), [200, 409]);

  const { rows } = await pool.query(
    "SELECT COUNT(*)::int AS n FROM request_status_history WHERE request_id = $1 AND to_status = 'cancelled'",
    [id],
  );
  assert.equal(rows[0].n, 1);
});

test("rejecting needs a reason", async () => {
  const id = await createRequest();

  assert.equal((await act("admin", id, "reject")).status, 400);
  assert.equal((await act("admin", id, "reject", { reason: "Duplicate of an older request." })).status, 200);
});

test("admin pages reject farmers and agronomists", async () => {
  for (const url of ["/api/users/Users", "/api/activities", "/api/contact", "/api/dashboard/admin"]) {
    assert.equal((await api.get(url)).status, 401, url);
    assert.equal((await api.get(url).set(await as("ahmad"))).status, 403, url);
    assert.equal((await api.get(url).set(await as("lina"))).status, 403, url);
    assert.equal((await api.get(url).set(await as("admin"))).status, 200, url);
  }
});

test("a farmer can't read another user's profile", async () => {
  const url = `/api/users/getUser/${await idOf(emails.sara)}`;

  assert.ok([403, 404].includes((await api.get(url).set(await as("ahmad"))).status));
  assert.equal((await api.get(url).set(await as("sara"))).status, 200);
});

test("the sort field can't be used for SQL injection", async () => {
  const res = await api.get("/api/crops").query({ sort: "name; DROP TABLE crops" });

  assert.equal(res.status, 400);
  assert.equal((await api.get("/api/crops")).status, 200);
});
