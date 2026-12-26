import assert from "node:assert/strict";
import { test } from "node:test";
import { boundedSearchText, normalizePublicHead, permanentPublicPath } from "./public-head";
import { saoCarlosSpecialties } from "./sao-carlos-specialties";
import { approvedSearchCopy } from "./approved-search-copy";

test("titles and descriptions are bounded while preserving short copy", () => {
  assert.equal(boundedSearchText("São Carlos", 60), "São Carlos");
  assert.ok(boundedSearchText("Clínica de Recuperação em São Carlos SP | Acolhimento Especializado e Orientação", 60).length <= 60);
  assert.ok(boundedSearchText("Orientação familiar em São Carlos. ".repeat(10), 155).length <= 155);
});
test("one FAQ merges original questions and visible conversion questions", () => {
  const question = { "@type": "Question", name: "Local?", acceptedAnswer: { "@type": "Answer", text: "Resposta original" } };
  const head = normalizePublicHead({ scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@graph": [{ "@type": "WebPage" }, { "@type": "FAQPage", mainEntity: [question] }, { "@type": "FAQPage", mainEntity: [question] }] }) }] }, "/internacao-voluntaria-sao-carlos");
  const graphs = head.scripts.map(s => JSON.parse(s.children));
  const faq = graphs.filter(s => s["@type"] === "FAQPage");
  assert.equal(faq.length, 1);
  assert.equal(faq[0].mainEntity.length, 6);
  assert.deepEqual(faq[0].mainEntity[0], question);
  assert.equal(graphs[0]["@graph"][0]["@type"], "WebPage");
});
test("home does not duplicate its existing conversion questions", () => {
  const head = normalizePublicHead({ scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@type": "FAQPage", mainEntity: [{ name: "Original" }] }) }] }, "/");
  assert.equal(JSON.parse(head.scripts[0]!.children).mainEntity.length, 1);
});
test("permanent slash redirect preserves query and excludes write/API requests", () => {
  assert.equal(permanentPublicPath(new URL("https://example.org/cidades/?x=1"), "GET"), "/cidades?x=1");
  for (const path of ["/", "/api/public/test/", "/_serverFn/x/"]) assert.equal(permanentPublicPath(new URL(`https://example.org${path}`), "GET"), undefined);
  assert.equal(permanentPublicPath(new URL("https://example.org/cidades/"), "POST"), undefined);
});

test("São Carlos feminina mantém título e descrição completos dentro dos limites", () => {
  const { title, description } = saoCarlosSpecialties.women;
  const meta = [{ title }, { name: "description", content: description }, { property: "og:title", content: title }];
  const head = normalizePublicHead({ meta }, "/clinica-recuperacao-feminina-sao-carlos");
  assert.deepEqual(head.meta, meta);
  assert.ok(title.length <= 60);
  assert.ok(description.length <= 155);
});

test("approved search-only scope contains exactly ten titles and eighteen descriptions", () => {
  const copy = Object.values(approvedSearchCopy);
  assert.equal(copy.length, 24);
  assert.equal(copy.filter(entry => entry.title !== undefined).length, 10);
  assert.equal(copy.filter(entry => entry.description !== undefined).length, 18);
  for (const path of ["/", "/clinica-de-recuperacao-em-sorocaba-sp", "/clinica-de-recuperacao-em-aracatuba-sp", "/clinica-de-recuperacao-em-bauru-sp"]) {
    assert.equal(approvedSearchCopy[path], undefined);
  }
});

for (const [path, copy] of Object.entries(approvedSearchCopy)) {
  test(`approved metadata remains complete and isolated: ${path}`, () => {
    for (const [key, text] of Object.entries(copy)) {
      assert.ok(text.length <= (key === "title" ? 60 : 155));
      assert.ok(!text.includes("…"));
    }
    const other: { property: string; content: string; title?: never } = { property: "og:url", content: `https://example.org${path}` };
    const links = [{ rel: "canonical", href: `https://example.org${path}` }];
    const input = {
      meta: [{ title: "Título original" }, { name: "description", content: "Descrição original" },
        { property: "og:title", content: "Título original" }, { property: "og:description", content: "Descrição original" },
        { name: "twitter:title", content: "Título original" }, { name: "twitter:description", content: "Descrição original" }, other],
      links,
    };
    const head = normalizePublicHead(input, path);
    assert.equal(head.meta[0]?.title, copy.title ?? "Título original");
    assert.equal(head.meta[1]?.content, copy.description ?? "Descrição original");
    assert.equal(head.meta[2]?.content, copy.title ?? "Título original");
    assert.equal(head.meta[3]?.content, copy.description ?? "Descrição original");
    assert.equal(head.meta[4]?.content, copy.title ?? "Título original");
    assert.equal(head.meta[5]?.content, copy.description ?? "Descrição original");
    assert.deepEqual(head.meta[6], other);
    assert.equal(head.links, links);
    assert.equal(input.meta[0]?.title, "Título original");
  });
}
