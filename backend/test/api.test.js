import { after, before, test } from "node:test";
import assert from "node:assert/strict";

process.env.DATABASE_URL ||= "postgresql://test:test@127.0.0.1:5432/mau_test";
process.env.JWT_SECRET ||= "local-test-secret-that-is-at-least-thirty-two-characters";
process.env.NODE_ENV = "test";

const { createApp } = await import("../src/app.js");
const app = createApp();
let server;
let baseUrl;

before(async () => {
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  );
});

test("health endpoint reports the API as available", async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("protected endpoints reject requests without a token", async () => {
  const response = await fetch(`${baseUrl}/api/students`);
  assert.equal(response.status, 401);
  assert.equal((await response.json()).message, "Authentication required.");
});

test("unknown API routes return a JSON 404", async () => {
  const response = await fetch(`${baseUrl}/api/not-a-route`);
  assert.equal(response.status, 404);
  assert.match((await response.json()).message, /Route not found/);
});
