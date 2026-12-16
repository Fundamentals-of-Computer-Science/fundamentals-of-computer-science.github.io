// Included inside lesson-book.jsx only for the section study. The standard
// renderer still owns checks, recall, syntax, solutions and lesson progress.
function useLayoutChoice() {
  const [choice, setChoice] = useState(parent.sectionStudy.layout)
  React.useLayoutEffect(() => {
    window.showStudy = setChoice
    return () => {
      delete window.showStudy
    }
  }, [])
  return choice
}

function usesBook(layout) {
  return layout === "book" || layout === "combined"
}

// Standalone review page. It has no lesson gates or progress of its own.
function LaterChapters() {
  const style = useReadingStyle("combined")
  function jump(event) {
    const target = document.getElementById(event.target.value)
    event.target.value = ""
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: "start" })
  }
  return (
    <div className="lesson-book" data-study="combined" data-mode="read">
      <nav className="lb-head s-sample-nav" aria-label="Code examples">
        <button type="button" onClick={() => parent.sectionStudy.choose("combined")}>
          <svg
            viewBox="0 0 20 20"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M17 10H3m6-6-6 6 6 6" />
          </svg>
          Back to lesson
        </button>
        <select value="" onChange={jump} aria-label="Jump to example">
          <option value="" disabled>
            Jump to example
          </option>
          {laterExamples.map(({ chapter, title }) => (
            <option key={chapter} value={`example-${chapter}`}>
              {chapter} · {title}
            </option>
          ))}
        </select>
      </nav>
      <article className="lb-read s-samples">
        <header className="s-lead">
          <Vignette />
          <div className="s-kicker">Chapters 2–4</div>
          <h1>Reading longer lines of C#</h1>
        </header>
        {laterExamples.map(({ chapter, title, context, lines, initialLine, board }) => (
          <section key={chapter} className="lb-act" id={`example-${chapter}`} tabIndex={-1}>
            <div className="s-act-head">
              <span className="s-count">Section {chapter}</span>
              <h2>{title}</h2>
            </div>
            <div className="s-explanation">
              <p>{context}</p>
              <ReadingBlock {...{ lines, style, initialLine, board }} tokens={laterTokens} />
            </div>
          </section>
        ))}
      </article>
    </div>
  )
}

// Two small drawings of the same reader. The material in their hands changes.
function Vignette({ writing = false }) {
  return (
    <svg
      className="s-art"
      viewBox="0 0 148 112"
      aria-hidden="true"
      stroke="#112f2c"
      strokeWidth="2.2"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    >
      <ellipse cx="75" cy="97" rx="60" ry="5" fill="currentColor" stroke="none" opacity=".12" />
      <path
        d="M20 78C32 66 23 28 49 17Q80 3 96 29C107 47 98 65 118 77L111 86Q104 93 94 86Q85 80 78 87Q70 95 60 87Q51 80 42 87Q31 96 20 78Z"
        fill="#fffdfa"
      />
      <path d="M40 31Q35 36 35 47" stroke="#dfddd1" strokeWidth="4" />
      <g transform={writing ? "translate(-4 1)" : "translate(5 0)"}>
        <ellipse cx="55" cy="44" rx="2.7" ry="4.4" fill="#112f2c" stroke="none" />
        <ellipse cx="78" cy="44" rx="2.7" ry="4.4" fill="#112f2c" stroke="none" />
        <path d="M64 49q3 3 6 0" />
        <path d="M46 50h6m29 0h6" stroke="#f48067" strokeWidth="4" />
      </g>
      {writing ? (
        <>
          <path d="M26 73h78l27 21H44z" fill="#fbe6a0" />
          <path d="M26 69h77l26 21H43z" fill="#fffcf5" />
          <path d="M50 76h19m-14 5h21" strokeWidth="1.4" />
          <path d="M35 56c-21 8-6 25 8 15 5-4 1-10-2-10" fill="#fffdfa" />
          <path d="m83 78 5-13 36-42q5-5 10 3l-35 44Z" fill="#fbe6a0" />
          <path d="m83 78 5-13 11 5Z" fill="#fffdfa" />
          <path d="m83 78 2-6 4 2Z" fill="#112f2c" />
          <path d="m117 31 7-8q5-5 10 3l-7 9Z" fill="#f48067" />
          <path d="M90 54c-10 2-1 24 12 12 6-6 0-11-6-10" fill="#fffdfa" />
        </>
      ) : (
        <>
          <path d="M36 56q20-5 38 7q22-12 42-7l-5 29q-20-3-37 8Q60 83 40 85Z" fill="#fffcf5" />
          <path d="M31 59q23-1 43 8q22-9 47-8l-6 33q-22-4-41 6Q54 89 36 92Z" fill="#fbe6a0" />
          <path d="M74 67v30M64 69l-13-4v18l6-3 7 5Z" fill="#f48067" />
          <path
            d="M27 64c20-6 18 15 4 15q-8 0-9-8M116 65c-12 1-10 18 4 13q7-3 4-10"
            fill="#fffdfa"
          />
          <path d="M89 72l12-2m-12 7 9-1" strokeWidth="1.4" />
        </>
      )}
      <path
        d="M12 43h9m-4-5v10m89-38v12m-5-6h10m21 34v8m-4-4h8"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  )
}
// Echo the illustration at the point where the explanation becomes a writing space.
function NoteIcon({ writing = false }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {writing ? (
        <path d="m4 16 13-13q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM15 5l4 4M4 16l4 4M13 21h8" />
      ) : (
        <path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14" />
      )}
    </svg>
  )
}

function ReadTitle({ model, layout }) {
  const lesson = model.source.mainLesson
  const title = lesson?.title || model.title
  if (layout === "current")
    return (
      <>
        <span className="lb-label">Lesson</span>
        <h1>{title}</h1>
        <p>{lesson?.intro}</p>
      </>
    )
  return (
    <header className="s-lead">
      {usesBook(layout) && <Vignette />}
      <div className="s-kicker">
        Lesson {model.chapterId.replace(/^ch/, "")}.{model.source.order}
      </div>
      <h1>{title}</h1>
      <p>
        A program asks you for a city. You type <strong>Rome</strong> and press Enter. How does the
        program remember your answer and count the letters in it?
      </p>
    </header>
  )
}
function ReadAct({ act, i, model, layout, blockStyle }) {
  const count = "Act " + (act.n || i + 1) + " of " + model.acts.length
  if (layout === "current")
    return (
      <>
        <span className="lb-label">{count}</span>
        <h2>{act.title}</h2>
        <Reading act={act} />
      </>
    )
  // Short illustrative copy for the city program. No edits to the lesson fixture.
  const sections = [
    [
      "Prompt the user",
      <>
        A <strong>prompt</strong> tells the user what to type.{" "}
        <code className="lb-token-call">Console.Write</code> displays the prompt and keeps the
        cursor on the same line. That leaves room for the user to type <strong>Rome</strong> right
        beside it.
      </>,
    ],
    [
      "Read and store the response",
      <>
        <code className="lb-token-call">Console.ReadLine()</code> gives the program the text the
        user entered. A piece of code that supplies a value is called a{" "}
        <strong>result-producing form</strong>. Here the call supplies the text{" "}
        <strong>Rome</strong>. The declaration stores it in the variable <code>city</code>.
      </>,
    ],
    [
      "Display the results",
      <>
        The program reads <code>city</code> to display <strong>Rome</strong>. It gets the number of
        letters from <code>city.Length</code> and adds <code>7 + 2</code> to find the sum. Each
        expression supplies a value to display. The stored city stays the same.
      </>,
    ],
  ]
  const [title, body] = sections[i] || [act.title]
  // The checks refer to lines in the whole city program, including earlier acts.
  const offset = model.acts.slice(0, i).reduce((n, a) => n + (a.code?.length || 0), 0)
  const lines = act.code?.map((text, j) => ({
    text,
    num: offset + j + 1,
    ...cityReadings.get(text),
  }))
  const explanation = [
    <>
      Display <code className="lb-token-value">"Type a city: "</code> on the console.
    </>,
    <>
      Read a line from the console and store it in <code>city</code>.
    </>,
    <>
      Display the city, its length and the sum of <code>7 + 2</code>.
    </>,
  ]
  return (
    <>
      <div className="s-act-head">
        <span className="s-count">{count}</span>
        <h2>{title}</h2>
      </div>
      {body ? (
        <div className="s-explanation">
          <p>{body}</p>
          {layout === "combined" &&
          lines?.length &&
          lines.every((line) => line.translationParts) ? (
            <ReadingBlock
              lines={lines}
              style={blockStyle}
              tokens={cityTokens}
              board={i === 1 ? "input" : undefined}
            />
          ) : (
            <div className="s-pair">
              <Code code={lines} />
              <div className="s-note">
                <h3>{layout === "combined" && <NoteIcon />}What this does</h3>
                <p>{explanation[i]}</p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <Reading act={act} />
      )}
    </>
  )
}
function WorkbookNote({ exercise, work, edit, combined }) {
  const trace = exercise.tag?.includes("trace")
  const repair = combined && exercise.tag === "repair"
  const title = trace ? "Your prediction" : repair ? "Your fix" : "Your plan"
  const hint = !combined
    ? "Optional notes…"
    : trace
      ? "What happens next?"
      : repair
        ? "Write the corrected line."
        : "What will your program do first?"
  return (
    <label className="s-note">
      {combined ? (
        <span className="s-note-title">
          <NoteIcon writing />
          {title}
          <small>Optional</small>
        </span>
      ) : (
        title
      )}
      <textarea
        rows={combined && !exercise.given?.length ? 5 : 3}
        value={work.notes || ""}
        onInput={(e) => edit({ notes: e.currentTarget.value })}
        placeholder={hint}
        spellCheck={false}
        autoCapitalize="off"
      />
    </label>
  )
}

function Task({ exercise: x, layout, work, edit }) {
  const margin = layout === "margin"
  const handoff = layout === "handoff" || layout === "combined"
  const constraints = x.constraints?.length > 0 && (
    <div className="s-list">
      <h3>{margin ? "Check your work" : "What to include"}</h3>
      <ol>
        {x.constraints.map((c, i) => (
          <li key={i}>
            {margin ? (
              <label>
                <input
                  type="checkbox"
                  checked={!!work[i]}
                  onChange={(e) => edit({ [i]: e.currentTarget.checked })}
                />
                {c}
              </label>
            ) : (
              c
            )}
          </li>
        ))}
      </ol>
    </div>
  )
  const source = x.given?.length > 0 && <Code code={x.given} />
  return (
    <div className="s-task">
      <p>
        {(x.statement || x.prompt).replace(/\d+ \+ \d+/g, (sum) => sum.replaceAll(" ", "\u00a0"))}
      </p>
      {handoff ? (
        <>
          <div className="s-pair">
            {source}
            <WorkbookNote exercise={x} combined={layout === "combined"} work={work} edit={edit} />
          </div>
          {constraints}
        </>
      ) : (
        <>
          {source}
          {constraints}
        </>
      )}
    </div>
  )
}
function StudyExercises({ model, state, patch, layout, prev, onPrev }) {
  const xs = model.exercises
  const index = Math.min(state.exercise || 0, xs.length - 1)
  const x = xs[index]
  const instruction = x.tag?.includes("trace")
    ? "Predict the result before running the code in your C# editor."
    : "Try it in your C# editor before opening the model answer."
  const heading = useRef(null)
  const focus = useRef(false)
  const work = state.studyWork?.[x.n] || {}
  const edit = (fields) =>
    patch({ studyWork: { ...state.studyWork, [x.n]: { ...work, ...fields } } })
  const go = (exercise) => {
    focus.current = true
    patch({ exercise })
  }
  React.useLayoutEffect(() => {
    if (focus.current) {
      focus.current = false
      window.scrollTo(0, 0)
      heading.current?.focus({ preventScroll: true })
    }
  }, [index])
  const number = (i) => String(xs[i].n || i + 1).padStart(2, "0")
  return (
    <div className="s-work">
      <nav className="s-index" aria-label="Exercises">
        <div className="s-kicker">Exercises</div>
        <div className="s-menu">
          {xs.map((item, i) => (
            <button
              key={item.n}
              title={item.title}
              aria-current={i === index ? "step" : undefined}
              onClick={() => go(i)}
            >
              <b>{number(i)}</b>
              <span>{item.title}</span>
            </button>
          ))}
        </div>
        <select
          value={index}
          aria-label="Choose an exercise"
          onChange={(e) => go(+e.currentTarget.value)}
        >
          {xs.map((item, i) => (
            <option key={item.n} value={i}>
              {number(i)} · {item.title}
            </option>
          ))}
        </select>
        <p className="lb-work-location">
          <span>{instruction} These exercises are ungraded.</span>
        </p>
      </nav>
      <div className="s-sheet">
        <header className="s-task-head">
          {usesBook(layout) && <Vignette writing />}
          <div className="s-kicker">
            Exercise {index + 1} of {xs.length} <span>{x.tag}</span>
          </div>
          <h1 ref={heading} tabIndex="-1">
            {x.title}
          </h1>
          <p className="s-where">{instruction} Ungraded.</p>
        </header>
        <ExerciseDoc
          key={index}
          compact
          exercise={x}
          model={model}
          study={{ layout, work, edit }}
        />
        <div className="s-paging">
          {index > 0 ? (
            <button onClick={() => go(index - 1)}>← Previous</button>
          ) : (
            <button onClick={onPrev}>← {prev.title}</button>
          )}
          {index < xs.length - 1 ? (
            <button onClick={() => go(index + 1)}>Next exercise →</button>
          ) : (
            <a href="/beta/">Back to book →</a>
          )}
        </div>
      </div>
    </div>
  )
}
