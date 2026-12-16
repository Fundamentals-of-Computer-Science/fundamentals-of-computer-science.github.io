/* Generated from beta-release-manifest.json. Do not edit directly. */
;(() => {
  const release = {
    buildStamp: "beta-84.11-startup-responsive-20261030",
    chapters: [
      {
        n: 0,
        id: "ch0",
        label: "Chapter 0",
        title: "Before You Begin",
        href: "/beta/Funcs/Ch0-1-Programs-Input-Output-Tour.html",
        releaseStatus: "released",
        lessons: [
          {
            id: "c0-1",
            number: 1,
            title: "Interact with a Program Using the Console",
            betaRoute: "/beta/Funcs/Ch0-1-Programs-Input-Output-Tour.html",
            releaseStatus: "released",
            tools: ["Write", "ReadLine", "WriteLine", "Length"],
          },
        ],
      },
      {
        n: 1,
        id: "ch1",
        label: "Chapter 1",
        title: "Booleans",
        href: "/beta/Funcs/Ch1-Chapter-Overview.html",
        releaseStatus: "coming-soon",
        lessons: [
          {
            id: "c1-1",
            number: 1,
            betaRoute: "/beta/Funcs/Ch1-1-Boolean-Values-State-Visible-Results.html",
            releaseStatus: "coming-soon",
          },
          {
            id: "c1-2",
            number: 2,
            betaRoute: "/beta/Funcs/Ch1-2-Simple-Decisions-From-Input.html",
            releaseStatus: "coming-soon",
          },
          {
            id: "c1-3",
            number: 3,
            betaRoute: "/beta/Funcs/Ch1-3-Truth-Tables-Compound-Evaluation.html",
            releaseStatus: "coming-soon",
          },
          {
            id: "c1-4",
            number: 4,
            betaRoute: "/beta/Funcs/Ch1-4-Ordered-Nested-Decisions.html",
            releaseStatus: "coming-soon",
          },
          {
            id: "c1-5",
            number: 5,
            betaRoute: "/beta/Funcs/Ch1-5-Boolean-Loops-Progress.html",
            releaseStatus: "coming-soon",
          },
          {
            id: "c1-6",
            number: 6,
            betaRoute: "/beta/Funcs/Ch1-6-Boolean-Methods-Operations.html",
            releaseStatus: "coming-soon",
          },
        ],
      },
      {
        n: 2,
        id: "ch2",
        label: "Chapter 2",
        title: "Integers and Doubles",
        href: "/beta/Funcs/Ch2-Numeric-Data-Memory-Sequence.html",
        releaseStatus: "coming-soon",
        lessons: [],
      },
      {
        n: 3,
        id: "ch3",
        label: "Chapter 3",
        title: "Arrays",
        href: "/beta/Funcs/Ch3-Array-Memory-Sequence.html",
        releaseStatus: "coming-soon",
        lessons: [],
      },
      {
        n: 4,
        id: "ch4",
        label: "Chapter 4",
        title: "Classes and Linked Lists",
        href: "/beta/Funcs/Ch4-Linked-Node-Chain-Sequence.html",
        releaseStatus: "coming-soon",
        lessons: [],
      },
    ],
  }

  const freezeRelease = (value) => {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value
    Object.values(value).forEach(freezeRelease)
    return Object.freeze(value)
  }

  freezeRelease(release)

  function funcsBetaReleaseChapter(chapterId) {
    return release.chapters.find((chapter) => chapter.id === chapterId)
  }

  function funcsBetaReleaseLesson(chapterId, lessonId) {
    return funcsBetaReleaseChapter(chapterId)?.lessons?.find((lesson) => lesson.id === lessonId)
  }

  function funcsBetaReleaseChapters() {
    return release.chapters
  }

  function funcsBetaReleaseAllows(chapter, lesson) {
    return (
      (!chapter || chapter.releaseStatus === "released") &&
      (!lesson || lesson.releaseStatus === "released")
    )
  }

  Object.assign(window, {
    FUNCS_BETA_RELEASE: release,
    funcsBetaReleaseChapter,
    funcsBetaReleaseLesson,
    funcsBetaReleaseChapters,
    funcsBetaReleaseAllows,
  })
})()
