import assert from "node:assert/strict";
import { test } from "node:test";
import { contextualWhatsappHref } from "./contextual-whatsapp";
import { intentDescriptionMax, intentDescriptionMin, intentRobots, intentTitleMax, searchIntentPages, withSearchIntent } from "./search-intent-metadata";

const entries = Object.entries(searchIntentPages);

test("search-intent titles and descriptions fit snippets and end in a full sentence", () => {
  for (const [path, intent] of entries) {
    assert.ok(intent.title.length <= intentTitleMax, `${path} title ${intent.title.length}`);
    assert.ok(intent.description.length <= intentDescriptionMax, `${path} description ${intent.description.length}`);
    assert.ok(intent.description.length >= intentDescriptionMin, `${path} description too short`);
    assert.match(intent.description, /[.!?]$/, path);
    assert.doesNotMatch(intent.description, /\.\.\.|…/, path);
  }
});

test("pages that already earn clicks keep their metadata", () => {
  for (const path of ["/", "/clinica-de-recuperacao-em-araraquara", "/clinica-de-recuperacao-em-araraquara-sp", "/clinica-de-recuperacao-em-sao-carlos-sp"]) {
    assert.equal(searchIntentPages[path], undefined, path);
  }
});

test("search-intent copy never promises an ambulance, ICU or cure", () => {
  for (const [path, intent] of entries) assert.doesNotMatch(`${intent.title} ${intent.description}`, /ambulân|UTI|cura/i, path);
});

test("search-intent pages use the single official WhatsApp with a page-specific message", () => {
  const href = contextualWhatsappHref("/tratamento-alcoolismo-rio-claro");
  assert.ok(href.startsWith("https://wa.me/5516997654579?text="));
  assert.match(decodeURIComponent(href), /tratamento para alcoolismo em Rio Claro/);
});

test("withSearchIntent overrides title, description and robots and keeps other tags", () => {
  const head = withSearchIntent("/contato", { meta: [{ title: "Old" }, { name: "description", content: "old" }, { property: "og:url", content: "u" }] });
  assert.deepEqual(head.meta?.[0], { title: searchIntentPages["/contato"]?.title });
  assert.ok(head.meta?.some((m) => m["name"] === "robots" && m["content"] === intentRobots));
  assert.ok(head.meta?.some((m) => m["property"] === "og:url" && m["content"] === "u"));
});
