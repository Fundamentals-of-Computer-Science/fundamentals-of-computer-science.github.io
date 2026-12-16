import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { format, resolveConfig } from "prettier"

const funcsDir = path.dirname(fileURLToPath(import.meta.url))
const betaDir = path.dirname(funcsDir)
const manifestPath = path.join(funcsDir, "beta-release-manifest.json")
const statePath = path.join(funcsDir, "beta-release-state.js")
const homePath = path.join(betaDir, "index.md")
const checkOnly = process.argv.includes("--check")
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"))

function fail(message) {
  throw new Error(`Invalid beta release manifest: ${message}`)
}

if (!/^beta-[a-z0-9.-]+$/.test(manifest.buildStamp)) fail("buildStamp must be a beta-* token")
if (!Array.isArray(manifest.chapters) || manifest.chapters.length !== 5)
  fail("chapters must cover Chapter 0 through Chapter 4")
if (!Array.isArray(manifest.activeEntries) || manifest.activeEntries.length === 0)
  fail("activeEntries must not be empty")

const ids = new Set()
for (const chapter of manifest.chapters) {
  if (ids.has(chapter.id)) fail(`duplicate chapter id ${chapter.id}`)
  ids.add(chapter.id)
  if (!["released", "coming-soon"].includes(chapter.releaseStatus))
    fail(`unknown releaseStatus for ${chapter.id}`)
  for (const lesson of chapter.lessons || []) {
    if (!["released", "coming-soon"].includes(lesson.releaseStatus))
      fail(`unknown releaseStatus for ${lesson.id}`)
    if (chapter.releaseStatus !== "released" && lesson.releaseStatus === "released") {
      fail(`${lesson.id} cannot be released while ${chapter.id} is coming soon`)
    }
  }
}

const activeSources = new Set()
const activeEntryPaths = manifest.activeEntries.map((entry) => {
  if (typeof entry.source !== "string" || path.extname(entry.source) !== ".html") {
    fail(`active entry source must be an HTML file: ${entry.source}`)
  }
  if (activeSources.has(entry.source)) fail(`duplicate active entry source: ${entry.source}`)
  activeSources.add(entry.source)

  const entryPath = path.resolve(funcsDir, entry.source)
  if (!entryPath.startsWith(`${funcsDir}${path.sep}`))
    fail(`active entry escapes beta/Funcs: ${entry.source}`)
  if (!fs.existsSync(entryPath)) fail(`active entry does not exist: ${entry.source}`)

  const realEntryPath = fs.realpathSync(entryPath)
  if (!realEntryPath.startsWith(`${funcsDir}${path.sep}`))
    fail(`active entry resolves outside beta/Funcs: ${entry.source}`)
  return realEntryPath
})

async function generatedState() {
  const state = JSON.stringify(
    {
      buildStamp: manifest.buildStamp,
      chapters: manifest.chapters.map(({ homeSummary, homeNote, ...chapter }) => chapter),
    },
    null,
    2,
  )

  const source = `/* Generated from beta-release-manifest.json. Do not edit directly. */
(() => {
  const release = ${state};

  const freezeRelease = (value) => {
    if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
    Object.values(value).forEach(freezeRelease);
    return Object.freeze(value);
  };

  freezeRelease(release);

  function funcsBetaReleaseChapter(chapterId) {
    return release.chapters.find((chapter) => chapter.id === chapterId);
  }

  function funcsBetaReleaseLesson(chapterId, lessonId) {
    return funcsBetaReleaseChapter(chapterId)?.lessons?.find((lesson) => lesson.id === lessonId);
  }

  function funcsBetaReleaseChapters() {
    return release.chapters;
  }

  function funcsBetaReleaseAllows(chapter, lesson) {
    return (!chapter || chapter.releaseStatus === 'released') &&
      (!lesson || lesson.releaseStatus === 'released');
  }

  Object.assign(window, {
    FUNCS_BETA_RELEASE: release,
    funcsBetaReleaseChapter,
    funcsBetaReleaseLesson,
    funcsBetaReleaseChapters,
    funcsBetaReleaseAllows,
  });
})();
`

  const prettierConfig = (await resolveConfig(statePath)) || {}
  return format(source, { ...prettierConfig, parser: "babel" })
}

function chapterCard(chapter) {
  if (chapter.releaseStatus === "released") {
    const lessonRows = chapter.lessons
      .filter((lesson) => lesson.releaseStatus === "released")
      .map((lesson) => `<p>${String(lesson.number).padStart(2, "0")} · ${lesson.title}</p>`)
      .join("")

    return `    <article class="beta-home-chapter beta-home-chapter--released" data-release-id="${chapter.id}">
      <div class="beta-home-chapter-heading">
        <span>${chapter.label}</span>
        <strong>${chapter.homeNote}</strong>
      </div>
      <h3>${chapter.title}</h3>
      <p>${chapter.homeSummary}</p>
      <div class="beta-home-lesson-directory">
        <span>Lesson directory</span>
        ${lessonRows}
      </div>
      <a href="${chapter.href}">Open ${chapter.label} <span aria-hidden="true">→</span></a>
    </article>`
  }

  return `    <article class="beta-home-chapter beta-home-chapter--coming-soon" data-release-id="${chapter.id}" aria-disabled="true">
      <div class="beta-home-card-preview" aria-hidden="true">
        <div class="beta-home-chapter-heading"><span>${chapter.label}</span></div>
        <h3>${chapter.title}</h3>
        <p>${chapter.homeSummary}</p>
      </div>
      <div class="beta-home-coming-soon"><strong>Coming soon</strong><span>${chapter.homeNote}</span></div>
    </article>`
}

function generatedHome() {
  const chapterZero = manifest.chapters.find((chapter) => chapter.id === "ch0")
  if (!chapterZero || chapterZero.releaseStatus !== "released")
    fail("Chapter 0 must be the released onboarding entry")

  return `---
title: Interactive Beta Book
---

<!-- Generated from beta-release-manifest.json · ${manifest.buildStamp} -->
<link rel="stylesheet" href="/beta/beta-home.css?v=${manifest.buildStamp}">

<section class="beta-home-hero" aria-labelledby="beta-start-title">
  <p class="beta-home-eyebrow">Start here · Chapter 0</p>
  <div class="beta-home-hero-grid">
    <div>
      <h2 id="beta-start-title">Learn how to use the book by using it.</h2>
      <p>Chapter 0 introduces the lesson controls, shows how programs accept input and produce output, and walks you through the console before the later chapters ask you to write code.</p>
      <a class="beta-home-start" href="${chapterZero.href}">Start Chapter 0 <span aria-hidden="true">→</span></a>
    </div>
    <div class="beta-home-console" aria-label="A program interaction shown in the console">
      <div class="beta-home-console-bar"><span></span><span></span><span></span><strong>console</strong></div>
      <pre><code>What is your name?
Ada
Hello, Ada!</code></pre>
      <p>input <span aria-hidden="true">→</span> program <span aria-hidden="true">→</span> output</p>
    </div>
  </div>
</section>

<section class="beta-home-contents" aria-labelledby="beta-contents-title">
  <div class="beta-home-section-heading">
    <p class="beta-home-eyebrow">Chapter contents</p>
    <h2 id="beta-contents-title">What you can use in the beta</h2>
    <p>Only completed material is open for student testing. Chapters still being built are visible as milestones, but they cannot be opened yet.</p>
  </div>

  <div class="beta-home-chapter-grid">
${manifest.chapters.map(chapterCard).join("\n")}
  </div>
</section>
`
}

function stampedEntry(source) {
  const stamp = manifest.buildStamp
  const localAsset =
    /((?:href|src)=")((?!https?:|\/\/|#)[^"?]+\.(?:css|js|jsx))(?:\?[^"<]*)?("(?:\s*\/>|\s*>))/g
  let next = source.replace(localAsset, `$1$2?v=${stamp}$3`)
  const buildMeta = `<meta name="funcs-beta-build" content="${stamp}"/>`
  const stateScript = `<script type="text/funcs-jsx" data-exports="FUNCS_BETA_RELEASE funcsBetaReleaseAllows" src="beta-release-state.js?v=${stamp}"></script>`

  if (/<meta name="funcs-beta-build"/.test(next)) {
    next = next.replace(/<meta name="funcs-beta-build" content="[^"]+"\/>/, buildMeta)
  } else {
    next = next.replace(
      '<meta name="viewport" content="width=device-width,initial-scale=1"/>',
      `<meta name="viewport" content="width=device-width,initial-scale=1"/>\n${buildMeta}`,
    )
  }

  if (/<script[^>]*src="beta-release-state\.js/.test(next)) {
    next = next.replace(
      /<script[^>]*src="beta-release-state\.js[^"]*"[^>]*><\/script>/,
      stateScript,
    )
  } else {
    next = next.replace(/(<script type="text\/funcs-jsx")/, `${stateScript}\n$1`)
  }

  return next
}

function emit(filePath, expected) {
  const current = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null
  if (checkOnly) {
    if (current !== expected) {
      process.stderr.write(
        `Generated beta release file is stale: ${path.relative(betaDir, filePath)}\n`,
      )
      process.exitCode = 1
    }
    return
  }
  if (current !== expected) fs.writeFileSync(filePath, expected)
}

emit(statePath, await generatedState())
emit(homePath, generatedHome())

for (const entryPath of activeEntryPaths) {
  const current = fs.readFileSync(entryPath, "utf8")
  emit(entryPath, stampedEntry(current))
}

if (!checkOnly) console.log(`Generated beta release ${manifest.buildStamp}.`)
