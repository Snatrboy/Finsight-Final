import fs from "node:fs";
import assert from "node:assert/strict";
const json = (name) =>
  JSON.parse(
    fs.readFileSync(new URL("../src/data/" + name, import.meta.url), "utf8"),
  );
const manifest = json("researchManifest.json");
const models = json("modelRegistry.json");
const inference = json("inferenceRegistry.json");
const runs = json("researchRuns.json");
const apps = json("rawDistributions.json");
assert.equal(manifest.gold_labels, 1098);
assert.equal(manifest.test_id, 184);
assert.equal(manifest.test_ood, 125);
assert.equal(models.length, 44);
assert.equal(inference.length, 36);
assert.equal(runs.length, 292);
assert.equal(apps.length, 10);
assert.equal(new Set(models.map((x) => x.id)).size, 44);
for (const m of models) {
  for (const [split, field] of [
    ["test_id", "idMetrics"],
    ["test_ood", "oodMetrics"],
  ]) {
    const values = runs
      .filter((r) => r.model === m.name && r.aug === m.mode && r.uji === split)
      .map((r) => r.F1_pasangan);
    assert.equal(values.length, m.seedCount);
    assert.ok(
      Math.abs(
        values.reduce((a, b) => a + b, 0) / values.length -
          m[field].F1_pasangan,
      ) < 1e-8,
    );
  }
}
console.log(
  "Research data integrity OK: 44 configurations, 292 rows, 1,098 gold labels; inference registry isolated (36).",
);
