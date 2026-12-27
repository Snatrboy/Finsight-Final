import fs from "node:fs";
const pageNames = [
  "overview",
  "prediction",
  "batch",
  "evaluation",
  "dataset",
  "methodology",
];
const shell = JSON.parse(fs.readFileSync("src/data/shell.json", "utf8"));
if (!shell.sprite || !shell.header || !shell.rail || !shell.searchOverlay)
  throw new Error("Layout incomplete");
const ids = new Set();
const rec = (node) => {
  if (!node || typeof node !== "object") return;
  if (node.props?.id) {
    if (ids.has(node.props.id))
      throw new Error("Duplicate id: " + node.props.id);
    ids.add(node.props.id);
  }
  for (const x of node.children ?? []) rec(x);
};
for (const x of [
  shell.sprite,
  shell.header,
  shell.rail,
  shell.mobileActions,
  shell.toast,
  shell.searchOverlay,
])
  rec(x);
for (const name of pageNames) {
  const page = JSON.parse(
    fs.readFileSync(`src/data/page_${name}.json`, "utf8"),
  );
  if (page.props?.id !== name) throw new Error(`Invalid page: ${name}`);
  rec(page);
}
for (const id of [
  "sourceModel",
  "sourceManual",
  "liveText",
  "batchFile",
  "evalSplit",
  "cmReport",
  "researchReport",
  "dataApp",
  "methodFamily",
]) {
  if (!ids.has(id)) throw new Error(`Expected control missing: ${id}`);
}
console.log(
  `OK: ${pageNames.length} React-rendered screens; ${ids.size} unique element IDs.`,
);
