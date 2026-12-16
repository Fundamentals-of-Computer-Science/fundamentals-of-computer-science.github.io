/* Existing lesson fixtures remain the content authority. This adapter supplies
   the lesson-book presentation with one shape without rewriting authored data. */
;(() => {
  const defaultStages = [
    { id: "goal", kind: "fullExample", phaseId: "full-example", title: "Example" },
    { id: "pre-quiz", kind: "preQuiz", phaseId: "pre-quiz", title: "Pre-Quiz" },
    { id: "main-lesson", kind: "mainLesson", phaseId: "main-lesson", title: "Lesson" },
    {
      id: "rigorous-quiz",
      kind: "rigorousQuiz",
      phaseId: "post-reading-quiz",
      title: "Quiz",
    },
    { id: "exercises", kind: "exercises", phaseId: "exercises", title: "Exercises" },
  ]
  const modes = {
    fullExample: "run",
    preQuiz: "check",
    mainLesson: "read",
    rigorousQuiz: "check",
    exercises: "practice",
  }

  function lessonBookCodeLines(code, translations = []) {
    if (typeof window.funcsNormalizeCodeLines === "function") {
      return window.funcsNormalizeCodeLines(code, translations)
    }
    const lines = Array.isArray(code) ? code : code?.lines || []
    return lines.map((line, index) =>
      typeof line === "string"
        ? { id: `line-${index + 1}`, text: line, translation: translations[index] }
        : {
            ...line,
            id: line.id || `line-${index + 1}`,
            translation: line.translation ?? translations[index],
          },
    )
  }

  function lessonBookQuestion(question, id, code) {
    const kind =
      typeof window.flowQuestionKind === "function"
        ? window.flowQuestionKind(question)
        : question.kind ||
          (question.cells
            ? "row"
            : Array.isArray(question.correct)
              ? "order"
              : question.chips
                ? "chips"
                : "choice")
    return {
      ...question,
      id: question.id || id,
      kind,
      q: question.q || question.prompt || "",
      why: question.why || question.hint || "",
      mono: Boolean(question.mono),
      code: question.code || question.contextCode || code,
    }
  }

  function lessonBookPreQuiz(lesson) {
    const quiz = lesson.flow?.preQuiz || lesson.preQuiz || {}
    if (Array.isArray(quiz.categories)) {
      const correct = quiz.categories.map((category) => category.id)
      const items = Object.fromEntries(
        quiz.categories.map((category) => [
          category.id,
          quiz.hideOrderOrdinals ? { ...category, n: null } : category,
        ]),
      )
      const questions = correct.length
        ? [
            lessonBookQuestion(
              {
                id: "prequiz-order",
                kind: "order",
                q: quiz.part1Prompt,
                bank: quiz.shuffled || correct,
                correct,
                items,
                why: quiz.orderSuccess || "",
                retry: quiz.orderRetry || "",
                placeholder: "tap a category below",
                bankLabel: "Categories",
                code: quiz.part1Code,
              },
              "prequiz-order",
            ),
          ]
        : []
      quiz.categories.forEach((category) => {
        const detail = quiz.details?.[category.id]
        if (detail)
          questions.push({
            ...lessonBookQuestion(detail, `prequiz-${category.id}`),
            category,
          })
      })
      return questions
    }
    if (Array.isArray(quiz.questions)) {
      return quiz.questions.map((question, index) =>
        lessonBookQuestion(question, `prequiz-${index + 1}`),
      )
    }
    return (quiz.prompts || []).map((prompt, index) =>
      lessonBookQuestion(
        {
          ...prompt,
          kind: "chips",
          q: prompt.prompt,
          chips: quiz.bank || [],
          correct: quiz.answers?.[prompt.slot],
          why: prompt.hint,
        },
        `prequiz-${prompt.slot || index + 1}`,
        lesson.fullExample?.code,
      ),
    )
  }

  function lessonBookQuiz(lesson) {
    const quiz = lesson.flow?.rigorousQuiz || lesson.rigorousQuiz || {}
    const code = quiz.transferCode || lesson.rigorousQuiz?.transferCode
    if (Array.isArray(quiz.cards) || Array.isArray(quiz.questions)) {
      return (quiz.cards || quiz.questions).map((question, index) =>
        lessonBookQuestion(question, `quiz-${index + 1}`, code),
      )
    }
    const questions = []
    const columns =
      quiz.columns || Object.keys(quiz.stateRows?.[0] || {}).filter((column) => column !== "after")
    ;(quiz.stateRows || []).forEach((row, index) =>
      questions.push(
        lessonBookQuestion(
          {
            kind: "row",
            q: quiz.statePrompt || "Complete the state table.",
            rowLabel: `After ${row.after}`,
            columns,
            cells: columns.map((col) => ({
              col,
              chips: quiz.valueChoices || ["true", "false", "-"],
              correct: row[col],
            })),
            sourceRow: row,
          },
          `quiz-state-${row.after ?? index + 1}`,
          code,
        ),
      ),
    )
    const transferLines = lessonBookCodeLines(code)
    ;(quiz.translations || []).forEach((translation, index) => {
      if (!transferLines[index]) return
      const choices = quiz.translations.map((item) => item.text)
      questions.push(
        lessonBookQuestion(
          {
            kind: "choice",
            q: transferLines[index].text,
            choices,
            correct: index,
            translationId: translation.id,
            why: translation.text,
            mono: false,
          },
          `quiz-translation-${translation.id || index + 1}`,
          code,
        ),
      )
    })
    Object.entries(quiz.outputAnswers || {}).forEach(([slot, correct]) => {
      const reasoning = slot === "why"
      questions.push(
        lessonBookQuestion(
          {
            kind: "chips",
            q: reasoning ? quiz.reasonPrompt || "Why?" : quiz.outputPrompt || "What is the output?",
            chips: reasoning
              ? quiz.reasonChoices || []
              : quiz.outputChoices || ["true", "false", "(no output)"],
            correct,
            why: reasoning ? correct : quiz.outputAnswers.why || "",
          },
          `quiz-${slot}`,
          code,
        ),
      )
    })
    const blocks = Array.isArray(quiz.fillInCode)
      ? quiz.fillInCode
      : quiz.fillInCode
        ? [quiz.fillInCode]
        : []
    blocks.forEach((block, blockIndex) =>
      Object.entries(block.correctAnswers || {}).forEach(([slot, correct]) => {
        questions.push(
          lessonBookQuestion(
            {
              kind: "chips",
              q: block.prompt || block.title || "",
              label: slot,
              chips: block.bank || [],
              correct,
              why: block.feedback?.success || "",
              retry: block.feedback?.retry || "",
              fillInCode: block,
            },
            `quiz-fill-${block.id || blockIndex + 1}-${slot}`,
            code,
          ),
        )
      }),
    )
    return questions
  }

  function lessonBookConceptSteps(fullExample) {
    const lines = fullExample.code?.lines || []
    const states = fullExample.states || []
    const goals =
      typeof window.funcsNormalizeGoals === "function"
        ? window.funcsNormalizeGoals(fullExample.goals, fullExample.code?.goals)
        : fullExample.goals || fullExample.code?.goals || {}
    const steps = [
      {
        id: "before-execution",
        stateIndex: 0,
        lineIndex: null,
        rowKey: null,
        sourceLabel: "before execution",
      },
    ]
    Object.values(goals).forEach((goal, index) =>
      steps.push({
        id: `goal-intro-${goal.id || index + 1}`,
        goal: goal.id,
        goalFocus: goal.id,
        stateIndex: 0,
        lineIndex: null,
        rowKey: null,
        sourceLabel: `${goal.n ? `goal ${goal.n}` : `goal ${index + 1}`}: ${goal.label}`,
      }),
    )
    const rows = new Map()
    lines.forEach((line, lineIndex) => {
      rows.set(line.id, { row: line, lineIndex, rowKey: line.id })
      ;(line.scope || []).forEach((child, index) => {
        if (child.scopeClose) return
        const rowKey = child.id || `${line.id}-scope-${index + 1}`
        rows.set(rowKey, { row: child, lineIndex, rowKey, parentKey: line.id })
      })
    })
    if (fullExample.executionTrace?.length) {
      fullExample.executionTrace.forEach((trace, index) => {
        const rowKey = trace.rowKey || trace.lineId || trace.rowId
        const mapped = rows.get(rowKey) || {}
        steps.push({
          ...trace,
          id: trace.id || `trace-${index + 1}`,
          rowKey: rowKey || null,
          stateIndex: trace.stateIndex ?? Math.min(index + 1, Math.max(states.length - 1, 0)),
          lineIndex: mapped.lineIndex ?? null,
          parentKey: trace.parentKey || mapped.parentKey,
          sourceLabel: trace.sourceLabel || trace.label || `step ${index + 1}`,
          row: mapped.row
            ? { ...mapped.row, state: trace.state || trace.rowState || mapped.row.state }
            : null,
        })
      })
    } else {
      rows.forEach((mapped, rowKey) =>
        steps.push({
          ...mapped,
          id: rowKey,
          stateIndex: Math.min(mapped.lineIndex + 1, Math.max(states.length - 1, 0)),
          sourceLabel: `line ${mapped.lineIndex + 1}`,
        }),
      )
    }
    return steps
  }

  function lessonBookExample(lesson) {
    const fullExample = lesson.fullExample || {}
    const lines = lessonBookCodeLines(fullExample.code, fullExample.translations)
    const code = Array.isArray(fullExample.code) ? { lines } : fullExample.code || { lines }
    const normalizedExample = { ...fullExample, code: { ...code, lines } }
    let steps
    if (lesson.flow && typeof window.flowGoalSteps === "function") {
      steps = window.flowGoalSteps(normalizedExample)
    } else if (typeof window.funcsBuildFullExampleSteps === "function") {
      steps = window.funcsBuildFullExampleSteps(normalizedExample)
    } else if (!lesson.flow) {
      steps = lessonBookConceptSteps(normalizedExample)
    } else {
      steps = [{ id: "before-execution", eventType: "orientation", stateIndex: 0 }]
      if (fullExample.executionTrace?.length) {
        steps.push(
          ...fullExample.executionTrace.map((event) => ({ ...event, eventType: "execution" })),
        )
      } else {
        ;(fullExample.states || []).slice(1).forEach((state, index) =>
          steps.push({
            id: `state-${index + 1}`,
            eventType: "execution",
            stateIndex: index + 1,
            rowKey: lines[index]?.id || null,
          }),
        )
      }
    }
    const rows = new Map()
    lines.forEach((line) => {
      rows.set(line.id, line)
      ;(line.scope || []).forEach((child, index) =>
        rows.set(child.id || `${line.id}-scope-${index + 1}`, child),
      )
    })
    const events = steps.map((event, index) => {
      const baseState =
        fullExample.states?.[event.stateIndex ?? 0] ||
        fullExample.states?.[fullExample.states.length - 1] ||
        {}
      const rowState = event.rowState || event.state || event.row?.state
      const state = !lesson.flow
        ? {
            label: "Before execution",
            desc: "",
            ...baseState,
            ...rowState,
            memory: rowState?.memory || baseState.memory || [],
            console: rowState?.console || baseState.console || [],
          }
        : rowState || baseState
      return {
        ...event,
        id: event.id || `event-${index + 1}`,
        eventType:
          event.eventType ||
          (event.goalFocus ? "goal-transition" : event.rowKey ? "execution" : "orientation"),
        state,
        line: rows.get(event.rowKey) || event.row || null,
        title: state.label || event.sourceLabel || "",
        note: state.desc || event.note || "",
      }
    })
    return { ...fullExample, code, events }
  }

  function lessonBookAdapt(lesson) {
    if (!lesson || typeof lesson !== "object") throw new TypeError("A lesson fixture is required.")
    const authored = lesson.flow?.sequence
    const descriptors = Array.isArray(authored)
      ? typeof window.flowSequenceDescriptors === "function"
        ? window.flowSequenceDescriptors(lesson)
        : authored
      : typeof window.flowSequenceDescriptors === "function"
        ? window.flowSequenceDescriptors(lesson)
        : defaultStages
    const sequence = descriptors.map((descriptor, index) => {
      const kind = descriptor.blockType || descriptor.kind
      const phaseKind = defaultStages.find((stage) => stage.phaseId === descriptor.phaseId)?.kind
      return {
        ...descriptor,
        id: descriptor.id || `stage-${index + 1}`,
        kind,
        title: Array.isArray(authored)
          ? descriptor.title || lesson[kind]?.title || ""
          : defaultStages.find((stage) => stage.kind === kind)?.title || descriptor.title || "",
        mode: modes[kind] || modes[phaseKind] || "read",
        data:
          kind === "intro"
            ? lesson.flow?.intros?.[descriptor.intro]
            : lesson.flow?.[kind] || lesson[kind] || {},
      }
    })
    const acts = lesson.mainLesson?.acts || lesson.flow?.mainLesson?.acts || []
    const exercises =
      lesson.flow?.exercises?.problems ||
      lesson.exercises?.problems ||
      lesson.exercises?.items ||
      []
    return {
      id: lesson.id,
      title: lesson.title,
      chapterId: lesson.chapterId,
      lessonId:
        lesson.releaseId ||
        `${String(lesson.chapterId || "").replace(/^ch/, "c")}-${lesson.order || 1}`,
      learningTarget: lesson.learningTarget,
      availableSyntax: lesson.availableSyntax || [],
      stableUrl: lesson.stableUrl,
      sequence,
      example: lessonBookExample(lesson),
      prequiz: lessonBookPreQuiz(lesson),
      acts,
      checks: (lesson.flow?.mainLesson?.checks || []).map((question, index) =>
        lessonBookQuestion(question, `check-${index + 1}`),
      ),
      quiz: lessonBookQuiz(lesson),
      exercises,
      source: lesson,
    }
  }

  Object.assign(window, {
    lessonBookAdapt,
    lessonBookCodeLines,
    lessonBookQuestion,
    lessonBookExample,
    lessonBookPreQuiz,
    lessonBookQuiz,
  })
})()
