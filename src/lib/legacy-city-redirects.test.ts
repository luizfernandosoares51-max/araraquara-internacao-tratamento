import assert from "node:assert/strict";
import { test } from "node:test";
import { legacyCityRedirects } from "./legacy-city-redirects";

test("Taquaritininga misspellings redirect directly to canonical Taquaritinga paths", () => {
  assert.deepEqual(legacyCityRedirects, {
    "/internacao-involuntaria-taquaritininga": "/internacao-involuntaria-taquaritinga",
    "/resgate-remocao-taquaritininga": "/resgate-remocao-taquaritinga",
  });
  for (const [legacy, canonical] of Object.entries(legacyCityRedirects)) {
    assert.notEqual(legacy, canonical);
    assert.match(canonical, /taquaritinga$/);
  }
});
