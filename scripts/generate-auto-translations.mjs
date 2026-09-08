import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const sourceRoot = path.resolve("app");
const strings = new Set();

function normalize(value) {
  return value.replace(/\s+/g, " ").trim();
}

function visitDirectory(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      visitDirectory(filename);
      continue;
    }
    if (!/\.tsx?$/.test(entry.name)) continue;

    const source = fs.readFileSync(filename, "utf8");
    const sourceFile = ts.createSourceFile(
      filename,
      source,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );

    function visit(node) {
      if (
        (ts.isStringLiteral(node) ||
          ts.isNoSubstitutionTemplateLiteral(node) ||
          ts.isJsxText(node)) &&
        /[À-ỹĐđ]/.test(node.text)
      ) {
        const value = normalize(node.text);
        if (value) strings.add(value);
      }
      ts.forEachChild(node, visit);
    }
    visit(sourceFile);
  }
}

async function translate(text) {
  const url = new URL("https://translate.googleapis.com/translate_a/single");
  url.searchParams.set("client", "gtx");
  url.searchParams.set("sl", "vi");
  url.searchParams.set("tl", "en");
  url.searchParams.set("dt", "t");
  url.searchParams.set("q", text);
  let response;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    response = await fetch(url);
    if (response.ok) break;
    await new Promise((resolve) => setTimeout(resolve, 1500 * (attempt + 1)));
  }
  if (!response?.ok) throw new Error(`Translation failed: ${response?.status}`);
  const data = await response.json();
  return data[0].map((part) => part[0]).join("").trim();
}

visitDirectory(sourceRoot);
const outputFile = path.resolve("messages/auto.en.json");
const existing = fs.existsSync(outputFile)
  ? JSON.parse(fs.readFileSync(outputFile, "utf8"))
  : {};
const sourceStrings = [...strings]
  .filter((source) => !existing[source])
  .sort((a, b) => a.localeCompare(b, "vi"));

let completed = 0;
for (let index = 0; index < sourceStrings.length; index += 2) {
  const batch = sourceStrings.slice(index, index + 2);
  const results = [];
  for (const source of batch) {
    results.push([source, await translate(source)]);
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  for (const [source, english] of results) existing[source] = english;
  completed += batch.length;
  process.stdout.write(`\rTranslated ${completed}/${sourceStrings.length}`);
  fs.writeFileSync(outputFile, `${JSON.stringify(existing, null, 2)}\n`);
}

console.log(`\nSaved ${Object.keys(existing).length} translations.`);
