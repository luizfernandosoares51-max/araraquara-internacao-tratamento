import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { existsSync } from "node:fs";
import { regionalNavigation } from "./regional-navigation";

describe("regional discovery destinations", () => {
  it("uses the existing Araraquara URL rather than creating an SP alias", () => {
    const araraquara = regionalNavigation.filter(item => item.to.startsWith("/clinica-de-recuperacao-em-araraquara"));
    assert.deepEqual(araraquara.map(item => item.to), ["/clinica-de-recuperacao-em-araraquara"]);
  });

  it("links reactivated Bauru from the footer", () => {
    assert.equal(regionalNavigation.some(item => item.to === "/clinica-de-recuperacao-em-bauru-sp"), true);
  });

  it("shows the thirteen compact city destinations and only points to existing explicit routes", () => {
    assert.equal(regionalNavigation.length, 13);
    assert.deepEqual(regionalNavigation.map(item => item.label), [
      "Araraquara", "São Carlos", "Ribeirão Preto", "Rio Claro", "Matão", "Franca",
      "Taquaritinga", "Ibitinga", "Américo Brasiliense", "Bauru", "Araçatuba", "Sorocaba", "Vargem Grande Paulista",
    ]);
    for (const item of regionalNavigation) {
      assert.equal(existsSync(`src/routes${item.to}.tsx`), true);
      assert.equal(item.to.includes("#"), false);
    }
  });
});