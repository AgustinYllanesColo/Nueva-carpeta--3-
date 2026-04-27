const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const files = ["index.html", "site-config.js", "script.js", "styles.css"];
const contents = Object.fromEntries(
  files.map((file) => [file, fs.readFileSync(path.join(root, file), "utf8")])
);

const failures = [];
const warnings = [];

function fail(message) {
  failures.push(message);
}

function warn(message) {
  warnings.push(message);
}

if (contents["site-config.js"].includes("isPhonePlaceholder: true")) {
  fail("site-config.js mantiene isPhonePlaceholder: true.");
}

if (/540000000000|\+540000000000|\+54 000/.test(contents["site-config.js"])) {
  fail("site-config.js mantiene telefonos placeholder.");
}

if (/tel:\+540000000000/.test(contents["index.html"])) {
  fail("index.html mantiene fallback tel: placeholder.");
}

if ((contents["index.html"].match(/href="#"/g) || []).length > 0) {
  warn("index.html tiene enlaces href=\"#\" que dependen de JavaScript para resolverse.");
}

if (contents["styles.css"].includes("images.unsplash.com")) {
  warn("styles.css usa imagenes remotas de Unsplash; conviene reemplazarlas por assets locales optimizados.");
}

if (!fs.existsSync(path.join(root, "robots.txt"))) {
  fail("Falta robots.txt.");
}

if (!fs.existsSync(path.join(root, "netlify.toml"))) {
  warn("Falta netlify.toml o configuracion equivalente de hosting.");
}

warnings.forEach((message) => console.warn(`WARN: ${message}`));

if (failures.length) {
  failures.forEach((message) => console.error(`FAIL: ${message}`));
  process.exit(1);
}

console.log("Production check passed.");
