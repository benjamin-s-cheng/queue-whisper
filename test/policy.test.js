import assert from "node:assert/strict";
import test from "node:test";
import { handle } from "../src/policy.js";

test("invoice does not promise a refund", () => {
  const result = handle("the invoice INV-1990 looks wrong");
  assert.equal(result.intent, "billing");
  assert.match(result.reply, /can't promise a refund/);
});

test("locked login stays on access", () => {
  const result = handle("my login is locked");
  assert.equal(result.intent, "access");
  assert.match(result.reply, /password/);
});

test("unknown message asks which", () => {
  const result = handle("hello from the bench");
  assert.equal(result.intent, "other");
});
