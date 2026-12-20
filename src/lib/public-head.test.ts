import assert from "node:assert/strict";
import { test } from "node:test";
import { boundedSearchText, normalizePublicHead, permanentPublicPath } from "./public-head";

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

test("preserva título e descrição exatos da unidade feminina de São Carlos", () => {
  const title = "Clínica de Recuperação em São Carlos SP | Unidade Feminina 24h";
  const description = "Acolhimento especializado e discreto para mulheres em São Carlos SP. Orientação familiar 24h via WhatsApp, equipe multidisciplinar e acompanhamento seguro. Fale agora.";
  const head = normalizePublicHead({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }] }, "/clinica-recuperacao-feminina-sao-carlos");
  assert.deepEqual(head.meta, [{ title }, { name: "description", content: description }, { property: "og:title", content: title }]);
  const other = normalizePublicHead({ meta: [{ title }] }, "/outra-pagina");
  assert.equal(other.meta?.[0]?.["title"], "Clínica de Recuperação em São Carlos SP");
});
