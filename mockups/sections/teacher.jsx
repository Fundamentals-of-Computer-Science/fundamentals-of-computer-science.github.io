// An 80 × 42 sprite. The chalk marks change with the example.
function ChalkMarks({ topic }) {
  const chalk = "#f9fbe1"
  const gold = "#ffe18a"
  if (topic === "reverse") {
    const digits = [
      "M1 0h1v4h1v1H0V4h1V2H0V1h1Z",
      "M0 0h3v3H1v1h2v1H0V2h2V1H0Z",
      "M0 0h3v5H0V4h2V3H0V2h2V1H0Z",
    ]
    return (
      <>
        {[
          [0, 1, 2],
          [2, 1, 0],
        ].map((order, i) => (
          <g key={i} fill={i ? gold : chalk} transform={`translate(46 ${10 + i * 12})`}>
            <path d="M0 -1h3v1H1v5h2v1H0ZM21 -1h3v7h-3V5h2V0h-2Z" />
            {order.map((n, j) => (
              <path key={n} d={digits[n]} transform={`translate(${4 + j * 6} 0)`} />
            ))}
          </g>
        ))}
        <path fill="#91dabb" d="M57 17h2v2h1v-1h1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1h1v1h1Z" />
      </>
    )
  }
  if (topic === "accounts") {
    return (
      <>
        {[45, 55, 65].map((x, i) => (
          <g key={x} transform={`translate(${x} 10)`} fill={i === 0 ? gold : chalk}>
            <path fillRule="evenodd" d="M0 0h6v6H0ZM1 1v4h4V1Z" />
            {i < 2 && <path d="M6 2h4v1H6ZM8 1h1v3H8Z" />}
          </g>
        ))}
        <path fill="#91dabb" d="M45 20h13v1H45Zm15 0h6v1h-6Zm-12 4h5v1h-5Zm7 0h13v1H55Z" />
        <path fill={gold} d="M46 27h16v1H46Z" />
      </>
    )
  }
  return (
    <>
      <path fill={gold} d="M47 10h2v1h1v1h1v2h-1v1h-1v1h-2v-1h1v-1h1v-2h-1v-1h-1Zm6 5h6v1h-6Z" />
      <path fill={chalk} d="M46 20h7v1h-7Zm9 0h12v1H55Zm-9 4h13v1H46Z" />
      <path fill="#ff987a" d="M69 22h1v4h-6v1h1v1h-1v-1h-1v-1h-1v-1h1v-1h1v-1h1v1h-1v1h5Z" />
    </>
  )
}

function TeacherSprite({ topic }) {
  const ink = "#19332f"
  return (
    <svg viewBox="0 0 80 42" shapeRendering="crispEdges" aria-hidden="true" fill={ink}>
      <path fill="var(--accent)" opacity=".16" d="M3 39h29v1H3Zm31 0h44v1H34Z" />
      {/* Oak frame, slate, chalk rail and eraser. */}
      <path d="M36 3h40v1h1v29h2v3h-4v3h-4v-3H42v3h-4v-3h-4v-3h1V4h1Z" />
      <path fill="#ae6840" d="M36 4h40v30H36Zm3 32h2v2h-2Zm33 0h2v2h-2Z" />
      <path fill="#e99c59" d="M36 4h40v2H36Zm0 2h2v27h-2Zm38 1h1v25h-1ZM35 34h43v1H35Z" />
      <path fill="#ffdc92" d="M37 4h24v1H37Zm27 0h5v1h-5ZM36 5h1v15h-1Zm1 28h38v1H37Z" />
      <path d="M38 6h36v27H38Z" />
      <path fill="#23554a" d="M39 8h34v24H39Z" />
      <path fill="#2b6152" d="M40 8h21v1h-8v1h-6v1h-4v1h-3Zm32 18h1v5H57v-1h7v-1h4v-1h4Z" />
      <ChalkMarks topic={topic} />
      <path d="M63 29h9v4h-9Z" />
      <path fill="#fc9874" d="M64 30h7v2h-7Z" />
      <path fill="#ffd2a1" d="M64 30h6v1h-6Z" />
      <path fill="#fffde8" d="M47 31h6v1h-6Z" />
      <path fill="#ffdc80" d="M55 31h4v1h-4Z" />
      {/* The teacher adjusts the glasses before pointing. */}
      <g>
        <path d="M15 9H23V10H26V11H28V12H29V13H30V15H31V18H32V28H33V32H34V35H35V38H30V37H28V36H26V37H24V38H18V37H16V36H13V37H11V38H6V37H3V36H2V34H4V32H5V29H6V19H7V16H8V14H9V13H10V12H11V11H13V10H15Z" />
        <path
          fill="#fffef7"
          d="M15 10H23V11H26V12H28V13H29V15H30V18H31V29H32V32H33V35H34V37H31V36H29V35H25V36H23V37H19V36H17V35H12V36H10V37H6V36H4V35H5V33H6V30H7V19H8V16H9V14H10V13H11V12H13V11H15Z"
        />
        <path
          fill="#c1dcd7"
          d="M7 20h1v8h1v3h2v2h4v1h4v1h4v-1h3v-1h3v-2h2v-2h1v3h1v3h1v2h-3v-1h-2v-1h-4v1h-2v1h-4v-1h-2v-1h-5v1h-2v1H6v-1H4v-1h1v-2h1v-3h1Z"
        />
        <path fill="#e0efeb" d="M8 16h1v-2h1v-1h1v-1h2v-1h2v-1h4v1h-3v1h-2v1h-2v1h-1v2h-1v2H8Z" />
        {/* One-pixel wire frames lift independently of the eyes. */}
        <path d="M12 14h3v1h3v1h-3v-1h-3Zm17 0h-3v1h-2v1h2v-1h3Z" />
        <path
          className="s-specs"
          fill="none"
          stroke="#415852"
          d="M7 19.5h3 M10.5 18.5h10v5h-1v1h-8v-1h-1Z M21 20.5h2 M23.5 18.5h8v5h-1v1h-6v-1h-1Z"
        />
        <path className="s-eyes" d="M16 20h2v3h-2Zm11 0h2v3h-2Z" />
        <path fill="#ffac96" d="M10 25h3v1h-3Zm18 0h3v1h-3Z" />
        <path d="M20 26h3v1h-3Z" />
        {/* Bow tie and free hand. */}
        <path d="M16 29h2v1h2v1h2v-1h2v-1h2v5h-3v-1h-4v1h-3Z" />
        <path fill="#ff816c" d="M17 30h1v1h2v1h-1v1h-2Zm6 1h1v-1h1v3h-2Z" />
        <path fill="#ffdb7e" d="M20 31h2v1h-2Z" />
        <g className="s-adjust">
          <path d="M8 28h2v1h2v1h1v2h-1v1H9v-1H8v-1H7v-2h1Z" />
          <path fill="#fffef7" d="M8 28h1v1h2v1h1v2H9v-1H8Z" />
        </g>
        <g className="s-wand">
          <path stroke={ink} strokeWidth="2.5" d="M32 30L43 13" />
          <path stroke="#ffbd6c" d="M32 30L43 13" />
          <path d="M42 11h3v1h1v2h-1v1h-3v-1h-1v-2h1Z" />
          <path fill="#ff896a" d="M42 12h3v2h-3Z" />
        </g>
        <path d="M30 27h2v-1h1v-1h3v1h1v3h-1v1h-2v1h-3v-1h-1Z" />
        <path fill="#fffef7" d="M30 28h2v-1h2v-1h2v3h-2v1h-3v-1h-1Z" />
      </g>
      <g className="s-twinkle" fill="#ffcb59">
        <path d="M43 8h1v3h1v1h2v1h-2v1h-1v3h-1v-3h-1v-1h-2v-1h2v-1h1Z" />
        <path fill="#fffedf" d="M43 11h1v3h-1Zm-1 1h3v1h-3Z" />
        <path d="M40 9h1v1h-1Zm6-2h1v2h-1Zm-7 8h1v1h-1Z" />
      </g>
    </svg>
  )
}

function ChalkTeacher({ topic, taps }) {
  const [animation, setAnimation] = useState({ id: 0 })
  const play = (kind) => setAnimation(({ id }) => ({ kind, id: id + 1 }))
  const button = useRef(null)
  React.useLayoutEffect(() => {
    if (taps && !button.current.disabled) play("tap")
  }, [taps])
  useEffect(() => {
    const el = button.current
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => {
      el.disabled = motion.matches
    }
    sync()
    motion.addEventListener("change", sync)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.65) return
        observer.disconnect()
        if (!motion.matches) play("intro")
      },
      { threshold: 0.65 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      motion.removeEventListener("change", sync)
    }
  }, [])
  return (
    <button
      type="button"
      className="s-teacher"
      ref={button}
      data-playing={animation.kind}
      aria-label="Replay the ghost’s chalkboard animation"
      onClick={() => play("intro")}
    >
      <TeacherSprite key={animation.id} topic={topic} />
    </button>
  )
}
