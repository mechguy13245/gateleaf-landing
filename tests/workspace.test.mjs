import { test } from "node:test";
import assert from "node:assert/strict";
import { workspaceOrigin } from "../app/workspace.ts";

test("offers the local app only on the same loopback host", () => {
  assert.equal(workspaceOrigin("localhost:3003"), "http://localhost:3026");
  assert.equal(workspaceOrigin("127.0.0.1:3003"), "http://127.0.0.1:3026");
  assert.equal(workspaceOrigin("localhost.example.com"), null);
  assert.equal(workspaceOrigin(null), null);
});
test("public links require a trusted configured HTTPS origin", () => {
  const host = "gateleaf.example";
  assert.equal(workspaceOrigin(host, "https://app.example/"), "https://app.example");
  for (const origin of ["http://app.example", "https://app.example/#join", "javascript:alert(1)", "https://user:pass@app.example", ""]) {
    assert.equal(workspaceOrigin(host, origin), null);
  }
});
