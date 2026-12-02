import assert from "node:assert/strict";
import { test } from "node:test";
import { expansionCities, expansionServiceKeys, expansionServicePage, expansionServiceText, expansionMainText } from "./expansion-cities";
import { descriptionMax, titleMax } from "./search-ctr-metadata";

const origin = "http://localhost:8080";

test("Bauru is reactivated: main page answers 200 instead of redirecting", async () => {
  const response = await fetch(`${origin}/clinica-de-recuperacao-em-bauru-sp`, { redirect: "manual" });
  assert.equal(response.status, 200);
});

test("Bauru has nine specialty pages; Araçatuba, Sorocaba and Vargem Grande Paulista have twelve each", () => {
  const counts = Object.fromEntries(expansionCities.map(city => [city.slug, expansionServiceKeys(city).length]));
  assert.deepEqual(counts, { bauru: 9, aracatuba: 12, sorocaba: 12, "vargem-grande-paulista": 12 });
});

test("only Araçatuba is marked as an own unit", () => {
  assert.deepEqual(expansionCities.filter(city => city.ownUnit).map(city => city.slug), ["aracatuba"]);
});

test("rescue pages never use the word ambulância", () => {
  for (const city of expansionCities) {
    const page = expansionServicePage(city, "rescue");
    const copy = JSON.stringify(page) + JSON.stringify(expansionServiceText(city, "rescue"));
    assert.doesNotMatch(copy, /ambulância/i);
  }
});

test("titles and descriptions fit Google limits", () => {
  for (const city of expansionCities) {
    for (const text of [expansionMainText(city), ...expansionServiceKeys(city).map(key => expansionServiceText(city, key))]) {
      assert.ok(text.title.length <= titleMax, text.title);
      assert.ok(text.description.length <= descriptionMax, text.description);
    }
  }
});
