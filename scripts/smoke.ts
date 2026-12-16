import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  formatDate,
  getProject,
  getWriting,
  projects,
  writings,
} from "../lib/data";

assert.ok(getProject("veni"), "veni project should exist");
assert.equal(getProject("certigen"), undefined, "certigen was renamed to veni");
assert.ok(getWriting("read-your-error-messages"), "writing should exist");
assert.equal(projects.items[0]?.slug, "unpack", "Unpack should be the featured project");
assert.ok(projects.items.some((p) => p.slug === "readit"), "ReadIt present");
assert.ok(
  projects.items.every((p) => !p.githubUrl || p.githubUrl.startsWith("https://github.com/Danielkombou/")),
  "repo links must point at public Danielkombou repos",
);
assert.ok(
  projects.items.every((p) => !p.image || existsSync(join(process.cwd(), "public", p.image))),
  "every project image must exist under /public",
);
assert.ok(writings.items.some((w) => w.slug === "why-i-built-readit"), "ReadIt writing present");
assert.equal(formatDate("2026-08-12"), "12 Aug 2026");
assert.ok(writings.items.every((w) => /^\d{4}-\d{2}-\d{2}$/.test(w.date)));

console.log("smoke ok");
