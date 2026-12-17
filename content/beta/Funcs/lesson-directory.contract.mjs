import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

const funcsDir = path.dirname(fileURLToPath(import.meta.url));
const shellPath = path.join(funcsDir, 'tb-cycle-components.jsx');
const chapterZeroPath = path.join(funcsDir, 'flow-ch0-1-program-tour.jsx');
const chapterKitPath = path.join(funcsDir, 'lesson-kit', 'chapter-overview-kit.jsx');
const chapterOverviewHtmlPath = path.join(funcsDir, 'Ch1-Chapter-Overview.html');
const conceptKitPath = path.join(funcsDir, 'lesson-kit', 'concept-lesson-kit.jsx');
const flowStagesPath = path.join(funcsDir, 'lesson-kit', 'flow-lesson-stages.jsx');
const shellSource = fs.readFileSync(shellPath, 'utf8');
const chapterZeroSource = fs.readFileSync(chapterZeroPath, 'utf8');
const chapterKitSource = fs.readFileSync(chapterKitPath, 'utf8');
const chapterOverviewHtmlSource = fs.readFileSync(chapterOverviewHtmlPath, 'utf8');
const conceptKitSource = fs.readFileSync(conceptKitPath, 'utf8');
const flowStagesSource = fs.readFileSync(flowStagesPath, 'utf8');
const academicPanelSource = chapterKitSource.slice(
  chapterKitSource.indexOf('function FuncsAcademicChapterOverviewPanel'),
  chapterKitSource.indexOf('function FuncsPrototypeSwitcher'),
);
const compiledShell = transformSync(shellSource, {
  loader: 'jsx',
  format: 'iife',
  target: 'es2020',
}).code;

const sandbox = {
  console,
  window: {
    FUNCS_CHAPTERS: [],
    FUNCS_BETA_CHAPTER_OVERVIEWS: {
      ch1: { lessons: [{ id: 'c1-1' }, { id: 'c1-2' }, { id: 'c1-3' }] },
    },
  },
};
const context = vm.createContext(sandbox);
vm.runInContext(compiledShell, context, { filename: shellPath });
vm.runInContext(chapterZeroSource, context, { filename: chapterZeroPath });

const { tbLessonDirectoryCount } = sandbox.window;
assert.equal(typeof tbLessonDirectoryCount, 'function', 'The shell exports one shared lesson-directory availability model.');
assert.equal(
  tbLessonDirectoryCount(sandbox.window.CH0_PROGRAM_TOUR_LESSON),
  1,
  'The released Chapter 0 model resolves to one lesson.',
);
assert.equal(
  tbLessonDirectoryCount({ chapterId: 'ch1', chapterExamples: [{}, {}] }),
  3,
  'A shared academic chapter directory uses the canonical lesson registry.',
);
assert.equal(
  tbLessonDirectoryCount({ chapterId: 'custom', chapterExamples: [{}, {}] }),
  2,
  'A multi-lesson fixture without an academic registry uses its authored chapter examples.',
);

assert.match(
  shellSource,
  /const hasLessonSelector = Boolean\(lessonSelector\) && lessonDirectoryCount > 1/,
  'A selector trigger appears only when the directory contains multiple lessons.',
);
assert.match(shellSource, /aria-modal="true"/, 'The shared lesson directory uses modal dialog semantics.');
assert.match(shellSource, /tb-lesson-directory-backdrop/, 'The modal has a background-isolating backdrop.');
assert.match(
  shellSource,
  /directoryOpen \? \{ inert: '', 'aria-hidden': 'true' \} : \{\}/,
  'The chapter header is inert and hidden from assistive technology while the directory is open.',
);
assert.match(shellSource, /tbHandleLessonDirectoryKeyDown/, 'The shared modal owns Escape and focus-trap behavior.');
assert.match(shellSource, /triggerRef\?\.current\?\.focus\(\)/, 'Closing restores focus to the supplied chapter trigger.');
assert.match(shellSource, />\s*Close\s*</, 'The shared modal exposes a visible Close action.');
assert.match(shellSource, /function TBLessonDirectoryModal\(/, 'One exported component owns the lesson-directory modal interaction.');
assert.match(shellSource, /ReactDOM\.createPortal/, 'The modal renders outside the application root.');
assert.match(shellSource, /backgroundRoot\?\.setAttribute\('inert', ''\)/, 'The shared modal isolates the complete application background.');
assert.match(chapterKitSource, /<TBLessonDirectoryModal/, 'The full chapter overview reuses the shared lesson-directory modal.');
assert.doesNotMatch(chapterKitSource, /function FuncsChapterOverviewClickover\(/, 'The overview has no second modal implementation.');
assert.doesNotMatch(shellSource, /lessonSelector\.props\.lesson/, 'The shell does not inspect its rendered child for directory data.');
assert.match(conceptKitSource, /lessonDirectoryCount=\{tbLessonDirectoryCount\(lesson\)\}/, 'Concept lessons pass an explicit directory count.');
assert.match(flowStagesSource, /lessonDirectoryCount=\{tbLessonDirectoryCount\(lesson\)\}/, 'Flow lessons pass an explicit directory count.');
assert.match(
  chapterOverviewHtmlSource,
  /tb-cycle-components\.jsx[\s\S]*chapter-overview-kit\.jsx/,
  'The production overview loads the shared modal before its directory content.',
);
assert.doesNotMatch(
  academicPanelSource,
  /onClose|onKeyDown|tabIndex|returnFocusRef/,
  'The directory content does not duplicate the shell modal interaction contract.',
);

console.log('Shared lesson-directory interaction contract passed.');
