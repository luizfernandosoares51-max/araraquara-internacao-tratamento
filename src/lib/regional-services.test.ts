import assert from "node:assert/strict";
import { test } from "node:test";
import { regionalServiceCities, regionalServiceHead, regionalServicePage, regionalServiceScope, regionalServiceText, cityServiceLinks, blogRegionalLinks, type RegionalServiceKey } from "./regional-services";
import { descriptionMax, titleMax } from "./search-ctr-metadata";
import { regionalServiceGuidance } from "./city-service-guidance";

const keys: RegionalServiceKey[] = ["involuntary", "rescue", "women"];

test("seven cities get three service pages each, without Bauru", () => {
  const paths = regionalServiceCities.flatMap(city => keys.map(key => city.paths[key]));
  assert.equal(paths.length, 21);
  assert.equal(new Set(paths).size, 21);
  assert.ok(paths.every(path => !path.includes("bauru")));
  assert.ok(blogRegionalLinks.some(link => link.to === "/clinica-de-recuperacao-em-bauru-sp"));
});

test("search titles and descriptions fit Google limits", () => {
  for (const city of regionalServiceCities) for (const key of keys) {
    const text = regionalServiceText(city, key);
    assert.ok(text.title.length <= titleMax, text.title);
    assert.ok(text.description.length <= descriptionMax, text.description);
  }
});

test("own unit never performs involuntary hospitalization and rescue never promises an ambulance", () => {
  assert.equal(regionalServiceScope.ownInvoluntaryHospitalization, false);
  assert.equal(regionalServiceScope.promisesAmbulance, false);
  for (const city of regionalServiceCities) {
    const rescue = regionalServicePage(city, "rescue");
    const copy = [rescue.intro, ...rescue.sections.flatMap(s => s.paragraphs)].join(" ");
    assert.doesNotMatch(copy, /ambulância|UTI/i);
  }
});

test("women pages point to the São Carlos female unit", () => {
  for (const city of regionalServiceCities) {
    const page = regionalServicePage(city, "women");
    assert.match(page.intro, /São Carlos/);
  }
});

test("each page emits FAQPage schema matching its visible FAQs and a self canonical", () => {
  for (const city of regionalServiceCities) for (const key of keys) {
    const head = regionalServiceHead(city.slug, key);
    assert.equal(head.links[0]?.href, `https://centraldeacolhimentoereabilitacao.com${city.paths[key]}`);
    const graph = JSON.parse(head.scripts[0]!.children)["@graph"];
    const faq = graph.find((node: { "@type": string }) => node["@type"] === "FAQPage");
    assert.equal(faq.mainEntity.length, regionalServicePage(city, key).faqs.length);
  }
});

test("city service section links all six specialties", () => {
  assert.equal(cityServiceLinks("araraquara").length, 6);
  for (const city of regionalServiceCities) assert.equal(cityServiceLinks(city.slug).length, 6);
});

test("all 21 regional services render their city-specific guidance", () => {
  const headings = new Set<string>();
  for (const city of regionalServiceCities) for (const key of keys) {
    const guidance = regionalServiceGuidance[city.slug][key];
    const page = regionalServicePage(city, key);
    const title = `${city.name}: ${guidance.focus}`;
    assert.ok(page.sections.some(section => section.title === title && section.paragraphs.length === 2));
    headings.add(title);
  }
  assert.equal(headings.size, 21);
});
