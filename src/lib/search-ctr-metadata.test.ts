import assert from "node:assert/strict";
import { test } from "node:test";
import { cityCtrMetadata, homeCtrMetadata, rescueCtrMetadata, withSearchText } from "./search-ctr-metadata";

const cities = ["Araraquara", "São Carlos", "Matão", "Ibaté", "Américo Brasiliense", "Ribeirão Preto", "Porto Ferreira", "Taquaritinga"];

test("Home uses the requested Morada do Sol title within 60 characters", () => {
  assert.equal(homeCtrMetadata.title, "Centro de Reabilitação Morada do Sol | Internação 24h SP");
  assert.ok(homeCtrMetadata.description.length <= 155);
});
test("every city title starts with the city keyword and stays within limits", () => {
  for (const city of cities) {
    const { title, description } = cityCtrMetadata(city);
    assert.ok(title.startsWith(`Clínica de Recuperação em ${city}`), title);
    assert.ok(title.length <= 60, title);
    assert.ok(description.includes(city) && description.length <= 155, description);
  }
});
test("rescue titles stay within limits and do not promise an ambulance or fast arrival", () => {
  for (const city of cities) {
    const { title, description } = rescueCtrMetadata(city);
    assert.ok(title.startsWith(`Remoção e Resgate em ${city}`) && title.length <= 60, title);
    assert.ok(description.length <= 155, description);
    assert.doesNotMatch(`${title} ${description}`, /ambulância|chegada rápida|imediat/i);
  }
});
test("search text replaces title and descriptions but keeps other tags", () => {
  const head = withSearchText({ meta: [{ title: "old" }, { name: "description", content: "old" }, { property: "og:url", content: "u" }] }, { title: "new", description: "desc" });
  assert.deepEqual(head.meta, [{ title: "new" }, { name: "description", content: "desc" }, { property: "og:url", content: "u" }]);
});
