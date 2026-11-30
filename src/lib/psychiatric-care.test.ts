import assert from "node:assert/strict";
import { test } from "node:test";
import { psychiatricFaqSchema, psychiatricFaqs, psychiatricMetadata, psychiatricScope } from "./psychiatric-care";

test("psychiatric page title and description respect search limits", () => {
  assert.ok(psychiatricMetadata.title.length <= 60);
  assert.ok(psychiatricMetadata.description.length <= 155);
});
test("psychiatric page names the declared psychiatrist and nurse registrations", () => {
  assert.equal(psychiatricScope.psychiatrist.registration, "CRM-SP 119.473");
  assert.equal(psychiatricScope.nurse.registration, "COREN-SP 788016");
});
test("own unit is not presented as a hospital ward and acute risk goes to SAMU 192", () => {
  assert.equal(psychiatricScope.ownUnitHospitalWard, false);
  assert.equal(psychiatricScope.involuntaryAdmissionByHabilitatedUnit, true);
  assert.equal(psychiatricScope.emergencyPhone, "192");
});
test("FAQ schema matches the visible questions", () => {
  assert.deepEqual(psychiatricFaqSchema.mainEntity.map((item) => item.name), psychiatricFaqs.map((faq) => faq.question));
});
