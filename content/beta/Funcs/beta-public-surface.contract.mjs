import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const funcsDir = path.dirname(fileURLToPath(import.meta.url));
const contentDir = path.resolve(funcsDir, '..', '..');
const repoDir = path.resolve(contentDir, '..');
const read = (filePath) => fs.readFileSync(filePath, 'utf8');

const betaHome = read(path.join(contentDir, 'beta', 'index.md'));
const betaHomeCss = read(path.join(contentDir, 'beta', 'beta-home.css'));
const chapterZeroPrimary = read(path.join(contentDir, 'ch0', 'index.md'));
const chapterOnePrimary = read(path.join(contentDir, 'ch1', 'index.md'));
const chapterOneLessonPrimary = read(path.join(contentDir, 'ch1', 'ch1-1.md'));
const quartzConfig = read(path.join(repoDir, 'quartz.config.ts'));

const betaRoutes = Array.from(betaHome.matchAll(/href="(\/beta\/Funcs\/[^"]+)"/g), (match) => match[1]);
assert.deepEqual(
  Array.from(new Set(betaRoutes)),
  ['/beta/Funcs/Ch0-1-Programs-Input-Output-Tour.html'],
  'Chapter 0 is the only lesson route linked from the Beta home.',
);
assert.match(betaHome, /Start here · Chapter 0/, 'Chapter 0 is presented as the onboarding entry point.');
assert.match(betaHome, /Chapter contents/, 'The Beta home labels its chapter-level index as Chapter contents.');
assert.match(betaHome, /Lesson directory/, 'The released chapter card labels its lesson list as Lesson directory.');
assert.equal((betaHome.match(/beta-home-chapter--coming-soon/g) || []).length, 4, 'Chapters 1 through 4 are Coming soon cards.');
assert.doesNotMatch(betaHome, /archive|prototype|authoring|rationale|comparison/i, 'Internal and historical surfaces are absent from student navigation.');
assert.match(betaHomeCss, /filter: blur\(2\.2px\)/, 'Coming-soon chapter previews are blurred.');

assert.match(chapterZeroPrimary, /betaUrl: \/beta\/Funcs\/Ch0-1-Programs-Input-Output-Tour\.html/, 'Primary Chapter 0 links directly to its released Beta lesson.');
assert.doesNotMatch(chapterOnePrimary, /betaUrl:/, 'Unreleased Primary Chapter 1 falls back to the curated Beta home.');
assert.doesNotMatch(chapterOneLessonPrimary, /betaUrl:/, 'Unreleased Primary Chapter 1 lessons do not claim Beta counterparts.');

for (const requiredPattern of [
  'CONTEXT.md',
  'docs/**',
  'incoming_docs/**',
  'beta/Funcs/archive/**',
  'beta/Funcs/**/*.contract.mjs',
  'beta/Funcs/*Sequence*.html',
  'beta/Funcs/*Rationale.md',
  'beta/Funcs/lesson-kit/FLOW_AUTHORING.md',
]) {
  assert.ok(quartzConfig.includes(`"${requiredPattern}"`), `The build excludes ${requiredPattern}.`);
}
assert.match(quartzConfig, /\.\.\.betaRepositoryOnlyPatterns/, 'The repository-only pattern set is active in Quartz.');

console.log('Curated Beta public-surface contract passed.');
