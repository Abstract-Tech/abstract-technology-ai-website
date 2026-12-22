// Fails the build when a page, redirect or file the live site depends on is missing from dist/.
import { existsSync, readFileSync } from "node:fs";

const { pages } = JSON.parse(readFileSync("src/seo.json", "utf8"));
const read = (file) => (existsSync(file) ? readFileSync(file, "utf8") : "");
const problems = [];
const expect = (ok, message) => ok || problems.push(message);
const fileFor = (path) =>
  path === "/" ? "dist/index.html" : `dist${path}.html`;

for (const [path, { title }] of Object.entries(pages)) {
  expect(
    read(fileFor(path)).includes(title),
    `${path}: no prerendered page with its title`,
  );
}

const sitemap = read("dist/sitemap.xml");
const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  ([, url]) => new URL(url).pathname,
);
expect(
  listed.sort().join() === Object.keys(pages).sort().join(),
  "sitemap.xml and src/seo.json list different pages",
);

for (const [from, to] of [
  ["assistant", "/ai-assistant"],
  ["studio", "/ai-studio"],
]) {
  expect(
    read(`dist/${from}.html`).includes(`location.replace("${to}"`),
    `/${from}: no redirect`,
  );
}

for (const file of ["dist/404.html", "dist/CNAME", "dist/robots.txt"]) {
  expect(existsSync(file), `${file} is missing`);
}

const assets = read("dist/index.html").matchAll(
  /(?:src|href)="(\/[^"]+\.\w+)"/g,
);
for (const [, asset] of assets)
  expect(existsSync(`dist${asset}`), `${asset} is missing`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("dist check passed");
