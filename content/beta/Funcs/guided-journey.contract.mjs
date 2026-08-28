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
const conceptKitPath = path.join(funcsDir, "lesson-kit", "concept-lesson-kit.jsx")
const flowKitPath = path.join(funcsDir, "lesson-kit", "flow-lesson-kit.jsx")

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
const conceptKitSource = fs.readFileSync(conceptKitPath, "utf8")
const flowKitSource = fs.readFileSync(flowKitPath, "utf8")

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

const {
  tbInitialJourneyState,
  tbJourneyTransition,
  tbJourneyStepLocked,
  tbJourneyProgress,
  tbActionPresentation,
} = sandbox.window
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

assert.deepEqual(
  JSON.parse(JSON.stringify(tbJourneyProgress(chapterZeroSteps, 3))),
  {
    phaseNumber: 2,
    phaseCount: 5,
    phaseTitle: "Pre-Quiz",
    stepNumber: 2,
    stepCount: 2,
    overallPosition: 4,
    overallCount: 9,
  },
  "Compact progress identifies the current Phase and Step without depending on the stage rail.",
)
assert.deepEqual(
  JSON.parse(JSON.stringify(tbActionPresentation("Continue to Main Lesson", "primary"))),
  { label: "Continue", detail: "to Main Lesson", ariaLabel: "Continue: to Main Lesson" },
  "Long destinations become secondary detail while the primary action stays short.",
)
assert.deepEqual(
  JSON.parse(JSON.stringify(tbActionPresentation("Run next line", "primary"))),
  { label: "Run line", detail: "", ariaLabel: "Run line" },
  "Execution uses the agreed Run line action.",
)
assert.deepEqual(
  JSON.parse(JSON.stringify(tbActionPresentation("Check the order", "primary"))),
  { label: "Check", detail: "the order", ariaLabel: "Check: the order" },
  "Supporting detail keeps the normalized primary action vocabulary.",
)
assert.deepEqual(
  JSON.parse(JSON.stringify(tbActionPresentation("Previous line", "back"))),
  { label: "Back", detail: "", ariaLabel: "Back" },
  "Reverse navigation uses the agreed Back action.",
)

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
assert.match(
  shellSource,
  /tbJourneyProgress\(pages, active\)/,
  "The rendered shell uses the tested compact progress model.",
)
assert.match(
  shellSource,
  /tbActionPresentation\(nextLabel, 'primary'\)/,
  "The rendered shell uses the tested action vocabulary model.",
)
assert.match(shellSource, /aria-label="Lesson progress"/, "Progress has its own semantic region.")
assert.match(shellSource, /aria-label="Lesson actions"/, "Actions have their own semantic region.")
assert.match(
  shellSource,
  /Current stage position: \$\{progress\.overallPosition\} of \$\{progress\.overallCount\}/,
  "The progressbar describes the current stage position without introducing another Step count.",
)
assert.match(
  shellSource,
  /Back:\s*\{backAction\.detail\}/,
  "Back destinations stay visible as secondary action context.",
)
assert.match(
  shellSource,
  /\{nextAction\.label\}:\s*\{nextAction\.detail\}/,
  "Next-action detail is prefixed by its normalized action rather than a hard-coded verb.",
)
assert.match(shellSource, />\s*All stages\s*</, "Compact progress exposes the All stages control.")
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
  /ref=\{stagesTriggerRef\}/,
  "The All stages trigger remains an explicit focus-restoration target.",
)
assert.match(
  shellSource,
  /stagesTriggerRef\.current\?\.focus\(\)/,
  "Selecting a stage restores keyboard focus after the disclosure closes.",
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
assert.match(
  conceptKitSource,
  /className="funcs-code-block-scroll"/,
  "A code block owns one shared horizontal scroll boundary.",
)
assert.match(
  conceptKitSource,
  /className="funcs-code-line-source"[\s\S]*?overflowX: 'visible'/,
  "Individual source rows do not create nested horizontal scrollers.",
)
assert.match(
  flowKitSource,
  /\.flow-goal-code,[\s\S]*?\.flow-rigorous-code[\s\S]*?overflow-x: hidden !important;/,
  "Stage panels defer horizontal code scrolling to the shared code block.",
)

console.log("Guided Phase-and-Step journey contract passed.")
