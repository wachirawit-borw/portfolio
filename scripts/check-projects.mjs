// Validate the actual project data before running the production build.
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const dataPath = path.join(root, "src/components/projects/projectsData.ts");
const { outputText } = ts.transpileModule(await readFile(dataPath, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
});
const { projectsSection, portfolioProjects } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);

assert.ok(projectsSection.id && projectsSection.title && projectsSection.intro, "Missing section text");
assert.ok(Number.isInteger(projectsSection.autoDelayMs) && projectsSection.autoDelayMs > 0, "Invalid rotation interval");
assert.ok(Number.isInteger(projectsSection.maxVisibleCards) && projectsSection.maxVisibleCards >= 2, "Invalid deck size");

assert.ok(Array.isArray(portfolioProjects) && portfolioProjects.length > 0, "Keep at least one project while Projects is in the navigation.");
const ids = new Set();
for (const project of portfolioProjects) {
  assert.ok(project.id && !ids.has(project.id), `Missing or duplicate project id: ${project.id}`);
  ids.add(project.id);
  for (const field of ["title", "category", "description"]) {
    assert.ok(typeof project[field] === "string" && project[field].trim(), `${project.id}: missing ${field}`);
  }
  if (project.image) {
    const { src, alt, width, height } = project.image;
    assert.ok(alt.trim() && width > 0 && height > 0, `${project.id}: invalid image metadata`);
    if (src.startsWith("/") && !src.startsWith("//")) {
      const publicDir = path.join(root, "public");
      const filename = path.resolve(publicDir, src.slice(1));
      assert.ok(filename.startsWith(publicDir + path.sep), `${project.id}: image must stay inside public/`);
      assert.ok((await stat(filename)).isFile(), `${project.id}: preview image not found`);
    } else {
      assert.match(new URL(src).protocol, /^https?:$/, `${project.id}: invalid image URL`);
    }
  }
  for (const link of [project.liveUrl, project.sourceUrl]) {
    if (link) assert.match(new URL(link).protocol, /^https?:$/, `${project.id}: invalid project URL`);
  }
}
console.log(`Projects OK: ${ids.size} unique project(s); metadata, links and local preview paths checked.`);
