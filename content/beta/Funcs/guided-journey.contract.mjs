import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import vm from "node:vm"
import { fileURLToPath } from "node:url"
import { transformSync } from "esbuild"

const funcsDir = path.dirname(fileURLToPath(import.meta.url))
const stagesPath = path.join(funcsDir, "lesson-kit", "flow-lesson-stages.jsx")
const chapterZeroPath = path.join(funcsDir, "flow-ch0-1-program-tour.jsx")
const shellPath = path.join(funcsDir, "tb-cycle-components.jsx")

function evaluateJsx(filePath, context) {
  const source = fs.readFileSync(filePath, "utf8")
  const compiled = transformSync(source, {
    loader: "jsx",
    format: "iife",
    target: "es2020",
  }).code
  vm.runInContext(compiled, context, { filename: filePath })
  return source
}

const sandbox = { console, window: {} }
const context = vm.createContext(sandbox)
const stagesSource = evaluateJsx(stagesPath, context)
evaluateJsx(chapterZeroPath, context)
const shellSource = evaluateJsx(shellPath, context)

const chapterZero = sandbox.window.CH0_PROGRAM_TOUR_LESSON
assert.ok(chapterZero, "The Chapter 0 fixture must expose its lesson.")
assert.equal(
  sandbox.window.flowValidateLesson(chapterZero).valid,
  true,
  "The approved Chapter 0 exception must remain valid.",
)

const chapterZeroSteps = sandbox.window.flowSequenceDescriptors(chapterZero)
assert.equal(chapterZeroSteps.length, 9, "Chapter 0 keeps all nine approved Steps.")
assert.deepEqual(
  Array.from(chapterZeroSteps, (step) => step.id),
  [
    "intro-start",
    "goal",
    "intro-pre-quiz",
    "pre-quiz",
    "main-lesson",
    "intro-post-quiz",
    "rigorous-quiz",
    "intro-exercises",
    "exercises",
  ],
  "Phase metadata must not change the approved Chapter 0 page sequence.",
)
assert.deepEqual(
  Array.from(chapterZeroSteps, (step) => step.phaseTitle),
  [
    "Full Example",
    "Full Example",
    "Pre-Quiz",
    "Pre-Quiz",
    "Main Lesson",
    "Post-Reading Quiz",
    "Post-Reading Quiz",
    "Exercises",
    "Exercises",
  ],
  "The nine Steps must group around the five canonical Phases.",
)
assert.deepEqual(
  Array.from(chapterZeroSteps, (step) => step.phaseNumber),
  [1, 1, 2, 2, 3, 4, 4, 5, 5],
)
assert.deepEqual(
  Array.from(chapterZeroSteps, (step) => step.stepNumber),
  [1, 2, 1, 2, 1, 1, 2, 1, 2],
)
assert.deepEqual(
  Array.from(chapterZeroSteps, (step) => step.stepCount),
  [2, 2, 2, 2, 1, 2, 2, 2, 2],
)

const defaultLesson = JSON.parse(JSON.stringify(chapterZero))
delete defaultLesson.flow.sequence
delete defaultLesson.flow.intros
const defaultSteps = sandbox.window.flowSequenceDescriptors(defaultLesson)
assert.equal(defaultSteps.length, 5, "Chapter 1 and later retain the five-Phase default.")
assert.deepEqual(
  Array.from(defaultSteps, (step) => step.phaseNumber),
  [1, 2, 3, 4, 5],
)
assert.deepEqual(
  Array.from(defaultSteps, (step) => step.stepNumber),
  [1, 1, 1, 1, 1],
)
assert.deepEqual(
  Array.from(defaultSteps, (step) => step.stepCount),
  [1, 1, 1, 1, 1],
)

const missingPhaseLesson = JSON.parse(JSON.stringify(chapterZero))
delete missingPhaseLesson.flow.sequence[0].phaseId
assert.ok(
  sandbox.window
    .flowValidateLesson(missingPhaseLesson)
    .missing.includes("flow.sequence[0].phaseId"),
  "An extended sequence must reject missing Phase metadata.",
)

const mismatchedPhaseLesson = JSON.parse(JSON.stringify(chapterZero))
mismatchedPhaseLesson.flow.sequence[1].phaseId = "pre-quiz"
assert.ok(
  sandbox.window
    .flowValidateLesson(mismatchedPhaseLesson)
    .missing.includes("flow.sequence[1].phaseId for fullExample"),
  "A canonical page must reject a mismatched Phase.",
)

const outOfOrderPhaseLesson = JSON.parse(JSON.stringify(chapterZero))
outOfOrderPhaseLesson.flow.sequence[0].phaseId = "pre-quiz"
assert.ok(
  sandbox.window
    .flowValidateLesson(outOfOrderPhaseLesson)
    .missing.includes("flow.sequence phase order"),
  "An extended sequence must reject Phases that move backward.",
)

const { tbInitialJourneyState, tbJourneyTransition, tbJourneyStepLocked } = sandbox.window
let journey = tbInitialJourneyState()
assert.equal(journey.active, 0)
assert.equal(journey.highestUnlocked, 0)
assert.equal(tbJourneyStepLocked(journey, 1), true, "The next Step starts locked.")

journey = tbJourneyTransition(journey, { type: "select", index: 8 }, 9)
assert.equal(journey.active, 0, "Direct selection cannot bypass a locked future Step.")
assert.equal(journey.highestUnlocked, 0)

journey = tbJourneyTransition(journey, { type: "next" }, 9)
assert.equal(journey.active, 1, "Authored continuation activates exactly the next Step.")
assert.equal(journey.highestUnlocked, 1, "Authored continuation unlocks exactly the next Step.")
assert.equal(tbJourneyStepLocked(journey, 2), true, "Later Steps remain locked.")

journey = tbJourneyTransition(journey, { type: "back" }, 9)
assert.equal(journey.active, 0, "Back returns to the prior Step.")
assert.equal(journey.highestUnlocked, 1, "Back does not erase completed progress.")

journey = tbJourneyTransition(journey, { type: "select", index: 1 }, 9)
assert.equal(journey.active, 1, "A previously unlocked Step can be revisited.")

assert.match(
  stagesSource,
  /phaseNumber: stage\.phaseNumber/,
  "Phase metadata reaches the public page sequence.",
)
assert.match(
  stagesSource,
  /phaseStepNumber: stage\.stepNumber/,
  "Step metadata reaches the public page sequence.",
)
assert.match(
  shellSource,
  /tbJourneyStepLocked\(journey, i\)/,
  "The public sequence uses the tested journey access policy.",
)
assert.match(shellSource, /disabled=\{locked\}/, "Locked future Steps cannot be selected.")
assert.match(
  shellSource,
  /aria-disabled=\{locked \? 'true' : undefined\}/,
  "Locked future Steps expose disabled semantics.",
)
assert.match(
  shellSource,
  /tb-page-sequence-tab-lock[^>]*>Complete prior Step/,
  "Locked future Steps show a touch- and keyboard-discoverable prerequisite.",
)
assert.match(
  shellSource,
  /Phase \$\{item\.phaseNumber\}/,
  "Learner-facing progress names the Phase.",
)
assert.match(
  shellSource,
  /Step \$\{item\.phaseStepNumber\}/,
  "Learner-facing progress names the Step.",
)
assert.match(
  shellSource,
  /Lesson\$\{lessonNumber/,
  "The chapter strip names the current Lesson level.",
)
assert.doesNotMatch(
  shellSource,
  />step \{itemStep\}/i,
  "Internal progress must not create a second learner-facing Step meaning.",
)
assert.doesNotMatch(
  `${stagesSource}\n${shellSource}`,
  /local\s+step/i,
  "Learners must never see local step terminology.",
)

console.log("Guided Phase-and-Step journey contract passed.")
