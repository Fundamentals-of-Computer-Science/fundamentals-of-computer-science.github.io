import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import vm from "node:vm"
import { fileURLToPath } from "node:url"
import { spawnSync } from "node:child_process"

const funcsDir = path.dirname(fileURLToPath(import.meta.url))
const betaDir = path.dirname(funcsDir)
const read = (filePath) => fs.readFileSync(filePath, "utf8")

const manifestPath = path.join(funcsDir, "beta-release-manifest.json")
const statePath = path.join(funcsDir, "beta-release-state.js")
const manifest = JSON.parse(read(manifestPath))
const stateSource = read(statePath)
const betaHome = read(path.join(betaDir, "index.md"))
const generationCheck = spawnSync(
  process.execPath,
  [path.join(funcsDir, "generate-beta-release.mjs"), "--check"],
  {
    encoding: "utf8",
  },
)
assert.equal(
  generationCheck.status,
  0,
  generationCheck.stderr || "Generated release outputs must match the manifest.",
)

assert.match(
  manifest.buildStamp,
  /^beta-[a-z0-9.-]+$/,
  "The release has one stable cache/build stamp.",
)
assert.equal(manifest.chapters.length, 5, "The release state covers Chapters 0 through 4.")
assert.equal(manifest.chapters.find((chapter) => chapter.id === "ch0")?.releaseStatus, "released")
assert.ok(
  manifest.chapters
    .filter((chapter) => chapter.id !== "ch0")
    .every((chapter) => chapter.releaseStatus === "coming-soon"),
  "Chapter 0 is the only released chapter.",
)
assert.ok(
  manifest.chapters
    .find((chapter) => chapter.id === "ch1")
    ?.lessons.every((lesson) => lesson.releaseStatus === "coming-soon"),
  "Every direct Chapter 1 lesson remains gated by the same release state.",
)

const context = { window: {} }
vm.runInNewContext(stateSource, context, { filename: statePath })
assert.equal(
  context.window.FUNCS_BETA_RELEASE.buildStamp,
  manifest.buildStamp,
  "The browser registry uses the manifest stamp.",
)
assert.equal(context.window.funcsBetaReleaseChapter("ch0").releaseStatus, "released")
assert.equal(context.window.funcsBetaReleaseChapter("ch1").releaseStatus, "coming-soon")
assert.equal(context.window.funcsBetaReleaseLesson("ch1", "c1-1").releaseStatus, "coming-soon")
assert.equal(
  context.window.funcsBetaReleaseAllows(
    { releaseStatus: "released" },
    { releaseStatus: "coming-soon" },
  ),
  false,
  "A released chapter never bypasses a coming-soon direct lesson gate.",
)

assert.match(
  betaHome,
  new RegExp(`Generated from beta-release-manifest\\.json · ${manifest.buildStamp}`),
)
assert.match(betaHome, new RegExp(`/beta/beta-home\\.css\\?v=${manifest.buildStamp}`))
assert.doesNotMatch(
  betaHome,
  /href="\/beta\/Funcs\/Ch1-/,
  "The generated beta home does not publish Chapter 1 routes.",
)

for (const entry of manifest.activeEntries) {
  const source = read(path.join(funcsDir, entry.source))
  const localAssets = Array.from(
    source.matchAll(/(?:href|src)="((?!https?:|\/\/|#)[^"]+\.(?:css|js|jsx)(?:\?[^"]*)?)"/g),
    (match) => match[1],
  )

  assert.ok(localAssets.length > 0, `${entry.source} has local shared assets.`)
  assert.ok(
    localAssets.every((asset) => asset.endsWith(`?v=${manifest.buildStamp}`)),
    `${entry.source} uses only the shared release stamp for local assets.`,
  )
  assert.match(source, new RegExp(`beta-release-state\\.js\\?v=${manifest.buildStamp}`))
  assert.ok(
    source.indexOf("beta-release-state.js") < source.indexOf("tb-ch1-sequence.jsx") ||
      source.indexOf("beta-release-state.js") < source.indexOf("chapter-overview-fixtures.jsx"),
    `${entry.source} loads release state before a release consumer.`,
  )
}

const chapterTableSource = read(path.join(funcsDir, "tb-ch1-sequence.jsx"))
const overviewFixtureSource = read(path.join(funcsDir, "chapter-overview-fixtures.jsx"))
assert.match(
  chapterTableSource,
  /funcsBetaReleaseChapters\(\)/,
  "Chapter navigation consumes generated release state.",
)
assert.doesNotMatch(
  chapterTableSource,
  /const FUNCS_CHAPTERS = \[/,
  "Chapter navigation does not keep a second release table.",
)
assert.match(
  overviewFixtureSource,
  /funcsBetaReleaseChapter\(["']ch1["']\)/,
  "Chapter overview consumes generated chapter state.",
)
assert.match(
  overviewFixtureSource,
  /funcsBetaReleaseLesson\(["']ch1["'], lesson\.id\)/,
  "Direct lesson gates consume generated lesson state.",
)

const shellSource = read(path.join(funcsDir, "tb-cycle-components.jsx"))
const stageSource = read(path.join(funcsDir, "lesson-kit", "flow-lesson-stages.jsx"))
assert.match(
  shellSource,
  /funcsBetaReleaseAllows\(currentChapter, lessonRelease\)/,
  "The shell requires both chapter and lesson release.",
)
assert.match(
  stageSource,
  /lessonRelease=\{lessonRelease\}/,
  "Flow lessons pass their direct release state into the shell.",
)

console.log("Deterministic beta release contract passed.")
