import assert from "node:assert/strict";
import { test } from "node:test";
import { mobileTrustSeals } from "./mobile-trust";

test("mobile trust bar describes confirmed orientation and avoids absolute confidentiality", () => {
  assert.deepEqual(mobileTrustSeals, ["Orientação 24h", "Equipe Multidisciplinar", "Atendimento Sigiloso"]);
  assert.equal(mobileTrustSeals.includes("Sigilo Absoluto"), false);
});
