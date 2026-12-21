import assert from "node:assert/strict";
import { test } from "node:test";
import { expansionCities, expansionServiceKeys, expansionServicePage, expansionServiceText, expansionMainText } from "./expansion-cities";
import { descriptionMax, titleMax } from "./search-ctr-metadata";
import { getExpansionServiceGuidance } from "./city-service-guidance";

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

test("every expansion service has distinct local guidance and a matching FAQ", () => {
  const localQuestions: string[] = [];
  for (const city of expansionCities) for (const key of expansionServiceKeys(city)) {
    const guidance = getExpansionServiceGuidance(city.slug, key);
    const page = expansionServicePage(city, key);
    assert.ok(page.sections.some(section => section.title === `${city.name}: ${guidance.focus}` && section.paragraphs.length === 2));
    assert.ok(page.faqs.some(faq => faq.question === guidance.faq.question));
    assert.equal(page.faqs.length, 4);
    localQuestions.push(guidance.faq.question);
  }
  assert.equal(localQuestions.length, 45);
  assert.equal(new Set(localQuestions).size, localQuestions.length);
});
