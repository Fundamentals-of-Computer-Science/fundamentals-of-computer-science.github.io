import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

const funcsDir = path.dirname(fileURLToPath(import.meta.url));
const contentDir = path.resolve(funcsDir, '..', '..');
const fixturePath = path.join(funcsDir, 'chapter-overview-fixtures.jsx');
const kitPath = path.join(funcsDir, 'lesson-kit', 'chapter-overview-kit.jsx');
const cssPath = path.join(funcsDir, 'lesson-kit', 'chapter-overview.css');
const htmlPath = path.join(funcsDir, 'Ch1-Chapter-Overview.html');
const lessonHtmlPaths = [
  ['C1.1', 'Ch1-1-Boolean-Values-State-Visible-Results.html', '/ch1/ch1-1.html'],
  ['C1.2', 'Ch1-2-Simple-Decisions-From-Input.html', '/ch1/ch1-3.html'],
  ['C1.3', 'Ch1-3-Truth-Tables-Compound-Evaluation.html', '/ch1/ch1-2.html'],
];
const conceptKitPath = path.join(funcsDir, 'lesson-kit', 'concept-lesson-kit.jsx');
const cyclePath = path.join(funcsDir, 'tb-cycle-components.jsx');
const primaryChapterPath = path.join(contentDir, 'ch1', 'index.md');
const betaIndexPath = path.join(contentDir, 'beta', 'index.md');
const statePath = path.join(funcsDir, 'beta-release-state.js');
const manifestPath = path.join(funcsDir, 'beta-release-manifest.json');

const read = (filePath) => fs.readFileSync(filePath, 'utf8');
const fixtureSource = read(fixturePath);
const kitSource = read(kitPath);
const cssSource = read(cssPath);
const htmlSource = read(htmlPath);
const lessonHtmlSources = lessonHtmlPaths.map(([label, filename, primaryRoute]) => ({
  label,
  primaryRoute,
  source: read(path.join(funcsDir, filename)),
}));
const conceptKitSource = read(conceptKitPath);
const cycleSource = read(cyclePath);
const primaryChapterSource = read(primaryChapterPath);
const betaIndexSource = read(betaIndexPath);
const manifest = JSON.parse(read(manifestPath));
const bookPath = path.join(funcsDir, 'lesson-book', 'lesson-book.jsx');
const bookSource = read(bookPath);
const bookCssSource = read(path.join(funcsDir, 'lesson-book', 'book.css'));

const context = { window: {} };
vm.runInNewContext(read(statePath), context, { filename: statePath });
vm.runInNewContext(fixtureSource, context, { filename: fixturePath });
const chapter = context.window.CH1_BETA_CHAPTER_OVERVIEW;

assert.equal(chapter.lessons.length, 6, 'The approved Chapter 1 Core Path has six lessons.');
assert.equal(
  Array.from(chapter.lessons, (lesson) => lesson.id).join(','),
  'c1-1,c1-2,c1-3,c1-4,c1-5,c1-6',
  'Lessons stay in canonical order.',
);
assert.equal(chapter.betaOverviewRoute, '/beta/Funcs/Ch1-Chapter-Overview.html');
assert.equal(chapter.releaseStatus, 'coming-soon', 'Chapter 1 is explicitly unreleased.');
assert.equal(context.window.FUNCS_BETA_CHAPTER_OVERVIEWS.ch1, chapter, 'The chapter registry reuses the shared model.');
assert.ok(
  chapter.lessons.every((lesson) => /^\/beta\/Funcs\/[A-Za-z0-9-]+\.html$/.test(lesson.betaRoute)),
  'Every lesson names an exact normalized beta route.',
);
assert.ok(
  chapter.lessons.every((lesson) => lesson.releaseStatus === 'coming-soon'),
  'Every unfinished Chapter 1 lesson is explicitly coming soon.',
);

const bannedStudentFields = ['source', 'sourceAnchors', 'disposition', 'reviewTags', 'fixtureName', 'provenance'];
for (const lesson of chapter.lessons) {
  for (const field of bannedStudentFields) {
    assert.ok(!Object.hasOwn(lesson, field), `Student lesson data does not expose ${field}.`);
  }
}

assert.match(kitSource, /function funcsLessonReleaseAvailability\(lessons\)/, 'Availability is derived from authored release state.');
assert.match(kitSource, /lesson\.releaseStatus === 'released' \? 'available' : 'unavailable'/, 'Only released lessons become available.');
assert.doesNotMatch(kitSource, /method:\s*'HEAD'|fetch\(/, 'Route existence cannot publish unfinished work.');
assert.match(kitSource, /function FuncsChapterOverview\(/, 'The canonical overview renderer exists.');
assert.match(kitSource, /function FuncsAcademicChapterOverviewPanel\(/, 'The canonical lesson clickover exists.');
assert.match(kitSource, /Current lesson/, 'The clickover identifies the current lesson.');
assert.match(kitSource, /Open chapter overview/, 'The clickover links to the full overview.');
assert.match(kitSource, /status === 'available'/, 'Published selector entries branch to an available-row treatment.');
assert.match(kitSource, /className="chapter-clickover-row chapter-clickover-row--available"/, 'Published selector entries use one row-level link.');
assert.match(kitSource, /aria-label=\{`Open Lesson \$\{lesson\.number\}: \$\{lesson\.title\}`\}/, 'The row-level link has a descriptive accessible name.');
assert.match(kitSource, /<span className="chapter-open-action chapter-open-action--compact" aria-hidden="true">/, 'The visible Open beta treatment is not a nested link.');
assert.match(kitSource, /<FuncsOpenBetaAction lesson=\{lesson\} status=\{status\} compact \/>/, 'Coming-soon rows keep their disabled action.');
assert.match(kitSource, /<div className="chapter-clickover-row">[\s\S]*?\{rowContent\}[\s\S]*?<\/div>/, 'Coming-soon entries remain non-link rows.');
assert.doesNotMatch(kitSource, /No progress tracking/, 'Internal progress-policy copy is not student-facing.');
assert.doesNotMatch(kitSource, /Chapter directory/, 'Student-facing lesson lists do not use the ambiguous Chapter directory label.');
assert.match(kitSource, /Lesson directory/, 'Student-facing lesson lists use the Lesson directory label.');
assert.match(kitSource, /aria-label="Chapter navigation"/, 'The chapter strip uses the Chapter navigation label.');
assert.match(kitSource, /className="chapter-release-gate"/, 'The unreleased chapter overview has a full-page release gate.');
assert.match(kitSource, /\{\.\.\.\(!released \? \{ inert: '', 'aria-hidden': 'true' \} : \{\}\)\}/, 'The gated overview is non-interactive.');

assert.match(htmlSource, /Chapter 1: Booleans - FunCS Beta/, 'The page has a production title.');
assert.match(htmlSource, /LessonBookGate chapterId="ch1"/, 'The unreleased overview renders the shared lesson-book gate.');
const standaloneMount = /<div id="root"><p role="status">Loading lesson…<\/p><\/div>/;
assert.match(htmlSource, standaloneMount, 'The overview mount announces the loading state.');
assert.doesNotMatch(htmlSource, /<window\.FuncsChapterOverview|candidate-shell/, 'The active overview does not mount its superseded shell.');
assert.doesNotMatch(htmlSource, /prototype/i, 'The production page does not expose prototype framing.');
assert.match(cssSource, /\.chapter-overview-main--index/, 'The selected academic index styles are present.');
assert.match(cssSource, /\.chapter-lesson-clickover/, 'The in-lesson directory styles are present.');
assert.match(cssSource, /\.chapter-clickover-row--available:hover/, 'Available rows expose a whole-row hover treatment.');
assert.match(cssSource, /\.chapter-clickover-row--available:focus-visible/, 'Available rows expose a whole-row keyboard focus treatment.');
assert.match(cssSource, /\.chapter-overview-shell\[data-release-status="coming-soon"\]/, 'Coming-soon overview styles lock the hidden page behind the gate.');
assert.match(cssSource, /\.chapter-release-gate/, 'The overview gate has explicit overlay styles.');
assert.match(cssSource, /prefers-reduced-motion/, 'Motion has a reduced-motion path.');
for (const asset of ['lesson-book/theme.css', 'lesson-book/book.css', 'lesson-book/visualizers.css', 'lesson-book/book-visualizers.jsx', 'lesson-book/fixture-adapter.js', 'lesson-book/lesson-book.jsx', 'beta-release-state.js', 'chapter-overview-fixtures.jsx']) {
  assert.ok(htmlSource.includes(`${asset}?v=${manifest.buildStamp}`), `The overview loads stamped ${asset}.`);
}
assert.match(htmlSource, new RegExp(`<meta name="funcs-beta-build" content="${manifest.buildStamp}"`), 'The overview and runtime share one manifest stamp.');
assert.match(bookCssSource, /\.lesson-book\s*\{[\s\S]*?min-height:\s*100dvh;/, 'The active overview uses the full-viewport lesson-book surface.');
assert.match(htmlSource, new RegExp(`chapter-overview-kit\\.jsx\\?v=${manifest.buildStamp}`), 'The production overview uses the shared build stamp for its component.');

for (const { label, primaryRoute, source } of lessonHtmlSources) {
  for (const asset of ['lesson-book/theme.css', 'lesson-book/book.css', 'lesson-book/visualizers.css', 'lesson-book/book-visualizers.jsx', 'lesson-book/fixture-adapter.js', 'lesson-book/lesson-book.jsx', 'beta-release-state.js']) {
    assert.ok(source.includes(`${asset}?v=${manifest.buildStamp}`), `${label} loads stamped ${asset}.`);
  }
  assert.match(source, /LessonBookSequence lesson=\{window\.CH1_/, `${label} renders its authored lesson through the new baseline.`);
  assert.match(source, new RegExp(`chapter-overview-fixtures\\.jsx\\?v=${manifest.buildStamp}`), `${label} loads the shared chapter model.`);
  assert.match(source, new RegExp(`chapter-overview-kit\\.jsx\\?v=${manifest.buildStamp}`), `${label} loads the shared chapter renderer.`);
  assert.match(source, new RegExp(`tb-ch1-sequence\\.jsx\\?v=${manifest.buildStamp}`), `${label} loads the canonical Chapter 1 selector data.`);
  assert.match(source, standaloneMount, `${label} uses the standalone mount with loading status.`);
  assert.match(bookSource, /Primary edition/, 'The shared Tool Map supplies the edition action.');
  assert.match(bookSource, /model\.stableUrl/, 'Existing per-lesson Primary metadata supplies the destination.');
  const fixtureAsset = source.match(/src="(flow-ch1-[^"]+\.jsx)\?/)[1];
  const fixtureExport = source.match(/LessonBookSequence lesson=\{window\.([A-Z0-9_]+)\}/)[1];
  const lessonFixturePath = path.join(funcsDir, fixtureAsset);
  vm.runInNewContext(transformSync(read(lessonFixturePath), { loader: 'jsx', format: 'iife', target: 'es2020' }).code, context, { filename: lessonFixturePath });
  assert.equal(context.window[fixtureExport].stableUrl, primaryRoute, `${label} retains its exact Primary counterpart in the rendered fixture.`);
}
assert.match(conceptKitSource, /FuncsAcademicChapterOverviewPanel/, 'The lesson kit delegates to the academic clickover when available.');
assert.match(cycleSource, /tbHandleLessonDirectoryKeyDown/, 'The shared lesson shell owns the directory keyboard interaction.');
assert.match(cycleSource, /aria-modal="true"/, 'The shared lesson shell exposes modal directory semantics.');
assert.match(cycleSource, />\s*Close\s*</, 'The shared lesson shell gives the directory a visible close action.');
assert.match(cycleSource, /triggerRef\?\.current\?\.focus\(\)/, 'Closing restores focus to the supplied chapter trigger.');


// Evaluate the actual gate with the authored registry: hidden lessons never render.
Object.assign(context, {
  React: {
    createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
    useState: initial => [typeof initial === 'function' ? initial() : initial, () => {}],
    useEffect: () => {},
    useMemo: compute => compute(),
    useRef: value => ({ current: value }),
  },
});
vm.runInNewContext(transformSync(bookSource, { loader: 'jsx', format: 'iife', target: 'es2020' }).code, context, { filename: bookPath });
const gate = context.window.LessonBookGate({ chapterId: 'ch1' });
const gateText = node => typeof node === 'string' ? node : Array.isArray(node) ? node.map(gateText).join(' ') : node?.props ? gateText(node.props.children) : '';
assert.equal(gate.props.className, 'lesson-book');
assert.match(gateText(gate), /Coming soon/);
assert.match(gateText(gate), /Return to the beta/);
assert.equal(context.window.funcsBetaReleaseAllows(chapter, chapter.lessons[0]), false, 'The migrated overview cannot publish Chapter 1.');
assert.equal(context.window.funcsBetaReleaseAllows({ ...chapter, releaseStatus: 'released' }, chapter.lessons[0]), false, 'An unreleased lesson stays gated even in a released chapter.');
// Public Tool Map modal semantics and navigation callbacks are exercised by
// lesson-book/stage-interactions.contract.mjs.

assert.match(bookSource, /aria-label="Close contents"/, 'Contents provides an accessible close action.');
assert.match(bookSource, /crumb\.current\?\.focus\(/, 'Closing the map restores crumb focus.');

assert.doesNotMatch(primaryChapterSource, /betaUrl:/, 'Primary Chapter 1 does not claim an unreleased Beta counterpart.');
assert.doesNotMatch(betaIndexSource, /\/beta\/Funcs\/Ch1-Chapter-Overview\.html/, 'The public Beta home does not link to the unreleased overview.');
assert.match(betaIndexSource, /\/beta\/Funcs\/Ch0-1-Programs-Input-Output-Tour\.html/, 'The public Beta home starts with Chapter 0.');

console.log('Chapter overview production contract passed.');
