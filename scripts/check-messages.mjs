// Fails the build when EN or ES miss a key (or add one) compared with the French source.
// Arrays must have the same length; tags in rich-text strings (<em>, <b>) must match.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "messages");
const load = (l) => JSON.parse(readFileSync(join(dir, `${l}.json`), "utf8"));
const fr = load("fr");
const problems = [];

function tags(str) {
  return (str.match(/<\/?[a-z]+>/g) ?? []).join("");
}

function walk(a, b, path, locale) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b)) return problems.push(`${locale}: ${path} should be an array`);
    if (a.length !== b.length) problems.push(`${locale}: ${path} has ${b.length} items, FR has ${a.length}`);
    a.forEach((v, i) => b[i] !== undefined && walk(v, b[i], `${path}[${i}]`, locale));
  } else if (a && typeof a === "object") {
    if (!b || typeof b !== "object") return problems.push(`${locale}: ${path} should be an object`);
    for (const k of Object.keys(a)) {
      if (!(k in b)) problems.push(`${locale}: missing ${path}.${k}`);
      else walk(a[k], b[k], `${path}.${k}`, locale);
    }
    for (const k of Object.keys(b)) if (!(k in a)) problems.push(`${locale}: extra ${path}.${k}`);
  } else if (typeof a === "string") {
    if (typeof b !== "string") problems.push(`${locale}: ${path} should be a string`);
    else if (tags(a) !== tags(b)) problems.push(`${locale}: ${path} rich-text tags differ from FR`);
    else if (b.trim() === "") problems.push(`${locale}: ${path} is empty`);
  }
}

for (const l of ["en", "es"]) walk(fr, load(l), "", l);

if (problems.length) {
  console.error(`\nMessage check failed (${problems.length}):\n` + problems.slice(0, 60).map((p) => ` - ${p}`).join("\n"));
  process.exit(1);
}
console.log("Messages OK: fr, en and es have the same keys.");
