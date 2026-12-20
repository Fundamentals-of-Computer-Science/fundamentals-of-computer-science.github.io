/* tb-cycle-components.jsx - reusable beta components for example-first cycles */

const TB_STAGE_TONES = {
  example: '#2563eb',
  check: '#b45309',
  text: '#059669',
  transfer: '#7c3aed',
};

const TB_TOKEN_TONES = {
  type: ['#ede9fe', '#6d28d9'],
  value: ['#d1fae5', '#047857'],
  name: ['#dbeafe', '#1d4ed8'],
  op: ['#ffedd5', '#c2410c'],
  call: ['#cffafe', '#0e7490'],
};

const FUNCS_BETA_RELEASE_STATUS = Object.freeze({
  RELEASED: 'released',
  COMING_SOON: 'coming-soon',
});

function funcsBetaReleaseStatus(item) {
  return item?.releaseStatus || FUNCS_BETA_RELEASE_STATUS.COMING_SOON;
}

function funcsBetaIsReleased(item) {
  return funcsBetaReleaseStatus(item) === FUNCS_BETA_RELEASE_STATUS.RELEASED;
}

function TBChapterNavLink({ item, direction }) {
  if (!item) return null;
  const label = item.label || item.title;
  const prefix = direction === 'prev' ? '< ' : '';
  const suffix = direction === 'next' ? ' >' : '';
  const content = (
    <React.Fragment>
      <span aria-hidden="true">{prefix}</span>
      <span>{label}</span>
      <span aria-hidden="true">{suffix}</span>
    </React.Fragment>
  );
  const styles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minHeight: 24,
    border: '1px solid #dbe4ef',
    borderRadius: 5,
    background: '#fff',
    color: '#475569',
    padding: '3px 8px',
    fontSize: 11,
    fontWeight: 800,
    lineHeight: 1,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    cursor: item.href ? 'pointer' : 'default',
    opacity: item.href ? 1 : 0.45,
  };

  if (!item.href) {
    return (
      <span style={styles} aria-disabled="true">
        {content}
      </span>
    );
  }

  return (
    <a href={item.href} style={styles} aria-label={item.ariaLabel || label}>
      {content}
    </a>
  );
}

function TBChapterStrip({
  chapters,
  lessonNumber,
  lessonTitle,
  hasLessonSelector,
  lessonSelectorOpen,
  onToggleLessonSelector,
  selectorTriggerRef,
}) {
  if (!chapters || !chapters.length) return null;

  return (
    <nav aria-label="Chapter navigation" style={{
      minWidth: 0,
      display: 'grid',
      gridTemplateColumns: `repeat(${chapters.length}, minmax(96px, 1fr))`,
      alignItems: 'stretch',
      overflowX: 'auto',
      overflowY: 'hidden',
      height: '100%',
      background: '#f8fafc',
    }}>
      {chapters.map((chapter, index) => {
        const current = Boolean(chapter.current);
        const released = funcsBetaIsReleased(chapter);
        const label = chapter.label || `Chapter ${chapter.n}`;
        const currentLessonTitle = lessonTitle || chapter.title || null;
        const title = current && currentLessonTitle
          ? `Lesson${lessonNumber ? ` ${lessonNumber}` : ''} · ${currentLessonTitle}`
          : null;
        const selectorEnabled = current && released && hasLessonSelector;
        const styles = {
          minWidth: 96,
          height: '100%',
          display: 'grid',
          alignContent: 'center',
          justifyItems: 'center',
          gap: 2,
          borderLeft: index === 0 ? 'none' : '1px solid #e2e8f0',
          borderRight: current ? '1px solid #c7d2fe' : 'none',
          background: current ? '#eef5ff' : 'transparent',
          color: current ? '#1d4ed8' : '#64748b',
          padding: '4px 8px',
          lineHeight: 1,
          textDecoration: 'none',
          whiteSpace: 'nowrap',
          boxShadow: current ? 'inset 0 -2px 0 #2563eb' : 'none',
          font: 'inherit',
          appearance: 'none',
          opacity: released ? 1 : 0.54,
          cursor: selectorEnabled ? 'pointer' : current || !chapter.href || !released ? 'default' : 'pointer',
        };
        const content = (
          <React.Fragment>
            <span style={{
              fontSize: 9,
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: current ? '#2563eb' : '#94a3b8',
            }}>
              {label}
            </span>
            {title && (
              <span style={{
                maxWidth: '100%',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                fontSize: 11.5,
                fontWeight: 850,
                color: '#1e293b',
              }}>
                {title}
                {selectorEnabled && (
                  <span aria-hidden="true" style={{
                    display: 'inline-block',
                    marginLeft: 5,
                    color: '#2563eb',
                    fontSize: 10,
                    transform: lessonSelectorOpen ? 'rotate(180deg)' : 'none',
                  }}>⌄</span>
                )}
              </span>
            )}
            {!released && (
              <span style={{
                fontSize: 8.5,
                fontWeight: 850,
                color: '#64748b',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}>
                Coming soon
              </span>
            )}
          </React.Fragment>
        );

        if (selectorEnabled) {
          return (
            <button
              ref={selectorTriggerRef}
              key={chapter.id || chapter.n}
              type="button"
              style={styles}
              aria-current="page"
              aria-expanded={lessonSelectorOpen}
              aria-haspopup="dialog"
              onClick={onToggleLessonSelector}
            >
              {content}
            </button>
          );
        }

        if (current || !chapter.href || !released) {
          return (
            <span
              key={chapter.id || chapter.n}
              style={styles}
              aria-current={current ? 'page' : undefined}
              aria-disabled={!released ? 'true' : undefined}
            >
              {content}
            </span>
          );
        }

        return (
          <a key={chapter.id || chapter.n} href={chapter.href} style={styles} aria-label={`Go to ${label}`}>
            {content}
          </a>
        );
      })}
    </nav>
  );
}

function tbLessonDirectoryCount(lesson) {
  const canonicalLessons = window.FUNCS_BETA_CHAPTER_OVERVIEWS?.[lesson?.chapterId]?.lessons;
  if (Array.isArray(canonicalLessons)) return canonicalLessons.length;
  return Array.isArray(lesson?.chapterExamples) ? lesson.chapterExamples.length : 0;
}

function tbHandleLessonDirectoryKeyDown(event, root, onClose) {
  if (event.key === 'Escape') {
    event.preventDefault();
    onClose();
    return;
  }
  if (event.key !== 'Tab' || !root) return;

  const focusable = Array.from(root.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  ));
  if (!focusable.length) {
    event.preventDefault();
    root.focus();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (document.activeElement === root) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  } else if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function TBLessonDirectoryModal({
  open,
  onClose,
  triggerRef,
  children,
  title = 'Lesson directory',
  backdropClassName = '',
  dialogClassName = '',
}) {
  const dialogRef = React.useRef(null);
  const portalHostRef = React.useRef(null);
  const titleId = React.useId();

  if (!portalHostRef.current && typeof document !== 'undefined') {
    portalHostRef.current = document.createElement('div');
    portalHostRef.current.className = 'tb-lesson-directory-portal';
  }

  React.useEffect(() => {
    if (!open) return undefined;
    const portalHost = portalHostRef.current;
    const backgroundRoot = triggerRef?.current?.closest('#root') || document.getElementById('root');
    const backgroundWasInert = backgroundRoot?.hasAttribute('inert');
    const previousAriaHidden = backgroundRoot?.getAttribute('aria-hidden');
    document.body.appendChild(portalHost);
    backgroundRoot?.setAttribute('inert', '');
    backgroundRoot?.setAttribute('aria-hidden', 'true');
    const focusFrame = window.requestAnimationFrame(() => dialogRef.current?.focus());
    return () => {
      window.cancelAnimationFrame(focusFrame);
      if (backgroundRoot) {
        if (!backgroundWasInert) backgroundRoot.removeAttribute('inert');
        if (previousAriaHidden == null) backgroundRoot.removeAttribute('aria-hidden');
        else backgroundRoot.setAttribute('aria-hidden', previousAriaHidden);
      }
      portalHost.remove();
      window.requestAnimationFrame(() => triggerRef?.current?.focus());
    };
  }, [open, triggerRef]);

  if (!open || !portalHostRef.current) return null;

  return ReactDOM.createPortal((
    <div
      className={`tb-lesson-directory-backdrop ${backdropClassName}`.trim()}
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        display: 'grid',
        alignItems: 'start',
        padding: 'clamp(12px, 4vw, 28px)',
        background: 'rgba(15, 23, 42, 0.56)',
      }}
    >
      <section
        ref={dialogRef}
        className={dialogClassName || undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex="-1"
        onKeyDown={(event) => tbHandleLessonDirectoryKeyDown(event, dialogRef.current, onClose)}
        style={{
          width: 'min(960px, 100%)',
          maxHeight: 'calc(100dvh - 2 * clamp(12px, 4vw, 28px))',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          border: '1px solid #bfdbfe',
          borderRadius: 10,
          background: '#fff',
          boxShadow: '0 24px 64px rgba(15, 23, 42, 0.3)',
        }}
      >
        <header style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          padding: '10px 14px',
          borderBottom: '1px solid #dbe4ef',
          background: '#f8fafc',
        }}>
          <h2 id={titleId} style={{ margin: 0, color: '#1e293b', fontSize: 15 }}>
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            style={{
              minHeight: 32,
              border: '1px solid #bfdbfe',
              borderRadius: 6,
              background: '#fff',
              color: '#1d4ed8',
              padding: '5px 11px',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            Close
          </button>
        </header>
        <div style={{ minHeight: 0, overflow: 'auto' }}>{children}</div>
      </section>
    </div>
  ), portalHostRef.current);
}

function TBFlowShell({
  title,
  kicker,
  chapterNav,
  lessonRelease,
  children,
  lessonSelector,
  lessonDirectoryCount,
  lessonSelectorOpen,
  onToggleLessonSelector,
}) {
  const previousChapter = chapterNav && chapterNav.previous;
  const nextChapter = chapterNav && chapterNav.next;
  const chapters = chapterNav && chapterNav.chapters;
  const currentChapter = chapters?.find((chapter) => chapter.current);
  const currentChapterReleased = !currentChapter || funcsBetaIsReleased(currentChapter);
  const currentLessonReleased = !lessonRelease || funcsBetaIsReleased(lessonRelease);
  const currentContentReleased = typeof window.funcsBetaReleaseAllows === 'function'
    ? window.funcsBetaReleaseAllows(currentChapter, lessonRelease)
    : currentChapterReleased && currentLessonReleased;
  const releaseGateLabel = currentChapterReleased && lessonRelease
    ? `Lesson ${lessonRelease.number || ''}`.trim()
    : currentChapter?.label || `Chapter ${currentChapter?.n}`;
  const releaseGateCopy = currentChapterReleased && lessonRelease
    ? 'This lesson is still being prepared for student testing.'
    : 'This chapter is still being prepared for student testing.';
  const hasLessonSelector = Boolean(lessonSelector) && lessonDirectoryCount > 1;
  const directoryOpen = currentContentReleased && hasLessonSelector && Boolean(lessonSelectorOpen);
  const selectorTriggerRef = React.useRef(null);
  const closeLessonSelector = React.useCallback(() => {
    if (!directoryOpen) return;
    onToggleLessonSelector();
  }, [directoryOpen, onToggleLessonSelector]);

  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      background: '#fff', overflow: 'hidden',
      fontFamily: "'Source Sans 3', sans-serif",
      position: 'relative',
      }}>
      <div
        {...(directoryOpen ? { inert: '', 'aria-hidden': 'true' } : {})}
        style={{
        height: chapters ? 52 : 42,
        display: 'grid',
        gridTemplateColumns: chapters ? 'minmax(0, 1fr)' : 'auto minmax(0, 1fr) auto',
        alignItems: 'center', gap: 12,
        padding: '0 18px', borderBottom: '1px solid #e2e6ee',
        background: '#fff', flexShrink: 0, zIndex: 30,
        }}
      >
        {chapters ? (
          <TBChapterStrip
            chapters={chapters}
            lessonNumber={lessonRelease?.number}
            lessonTitle={title}
            hasLessonSelector={hasLessonSelector}
            lessonSelectorOpen={lessonSelectorOpen}
            onToggleLessonSelector={onToggleLessonSelector}
            selectorTriggerRef={selectorTriggerRef}
          />
        ) : (
          <React.Fragment>
            <div style={{
              minWidth: 0, display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <TBChapterNavLink item={previousChapter} direction="prev" />
              <span style={{
                fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: '#2563eb',
                background: '#dbeafe', padding: '2px 8px', borderRadius: 3,
                whiteSpace: 'nowrap',
              }}>{kicker}</span>
              <span style={{
                minWidth: 0, fontSize: 14, fontWeight: 700, color: '#1e293b',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {title}
              </span>
            </div>
            <div />
            <TBChapterNavLink item={nextChapter} direction="next" />
          </React.Fragment>
        )}
      </div>
      <TBLessonDirectoryModal
        open={directoryOpen}
        onClose={closeLessonSelector}
        triggerRef={selectorTriggerRef}
      >
        {lessonSelector}
      </TBLessonDirectoryModal>
      <div style={{ flex: 1, minHeight: 0, overflow: 'hidden', position: 'relative' }}>
        <div
          {...(!currentContentReleased || directoryOpen ? { inert: '', 'aria-hidden': 'true' } : {})}
          style={{
            width: '100%',
            height: '100%',
            filter: currentContentReleased ? 'none' : 'grayscale(0.75) blur(3px)',
            opacity: currentContentReleased ? 1 : 0.25,
            pointerEvents: currentContentReleased && !directoryOpen ? 'auto' : 'none',
            userSelect: currentContentReleased && !directoryOpen ? 'auto' : 'none',
          }}
        >
          {children}
        </div>
        {!currentContentReleased && (
          <section
            role="status"
            aria-labelledby="beta-coming-soon-title"
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 20,
              display: 'grid',
              placeItems: 'center',
              padding: 24,
              background: 'rgba(241, 245, 249, 0.58)',
            }}
          >
            <div style={{
              width: 'min(440px, 100%)',
              padding: '28px 30px',
              border: '1px solid #cbd5e1',
              borderRadius: 12,
              background: 'rgba(255,255,255,0.96)',
              boxShadow: '0 22px 55px rgba(15,23,42,0.16)',
              textAlign: 'center',
            }}>
              <span style={{
                display: 'block',
                marginBottom: 8,
                color: '#64748b',
                fontSize: 10,
                fontWeight: 900,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}>
                {releaseGateLabel}
              </span>
              <h1 id="beta-coming-soon-title" style={{
                margin: 0,
                color: '#1e293b',
                fontSize: 28,
                lineHeight: 1.1,
              }}>
                Coming soon
              </h1>
              <p style={{ margin: '12px auto 20px', color: '#64748b', lineHeight: 1.5 }}>
                {releaseGateCopy}
              </p>
              <a href="/beta/" style={{
                display: 'inline-flex',
                minHeight: 42,
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8px 14px',
                borderRadius: 6,
                background: '#1e3a5f',
                color: '#fff',
                fontWeight: 800,
                textDecoration: 'none',
              }}>
                Back to beta home
              </a>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function TBFlowStep({ n, label, caption, tone = TB_STAGE_TONES.example }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
      <span style={{
        width: 22, height: 22, borderRadius: '50%',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, fontSize: 10, fontWeight: 800,
        color: '#fff', background: tone,
        fontFamily: "'JetBrains Mono', monospace",
      }}>{n}</span>
      <span>
        <span style={{ display: 'block', fontSize: 12.5, fontWeight: 700, color: '#1e293b' }}>
          {label}
        </span>
        <span style={{ display: 'block', fontSize: 11.5, lineHeight: 1.35, color: '#64748b' }}>
          {caption}
        </span>
      </span>
    </div>
  );
}

function TBMiniPreview({ children, height = 255, scale = 0.34 }) {
  return (
    <div style={{
      height, border: '1px solid #e2e6ee', borderRadius: 7,
      overflow: 'hidden', background: '#fff',
      boxShadow: '0 1px 5px rgba(15,23,42,0.05)',
      position: 'relative',
    }}>
      <div style={{
        width: 960, height: Math.round(height / scale),
        transform: `scale(${scale})`, transformOrigin: 'top left',
        pointerEvents: 'none',
      }}>
        {children}
      </div>
    </div>
  );
}

function TBNativePreview({ children, height = 280 }) {
  return (
    <div style={{
      height, border: '1px solid #e2e6ee', borderRadius: 7,
      overflow: 'hidden', background: '#fff',
      boxShadow: '0 1px 5px rgba(15,23,42,0.05)',
    }}>
      {children}
    </div>
  );
}

function TBFlowStage({ n, title, tag, children, note, tone, stageCount = 4 }) {
  return (
    <div style={{
      minWidth: 250, flex: '1 1 0', display: 'flex', flexDirection: 'column',
      borderRight: n < stageCount ? '1px solid #edf1f7' : 'none',
      padding: '12px 12px 14px', gap: 9,
    }}>
      <div style={{ minHeight: 68 }}>
        <TBFlowStep n={n} label={title} caption={note} tone={tone} />
        <span style={{
          display: 'inline-block', marginTop: 7,
          fontFamily: "'JetBrains Mono', monospace", fontSize: 9.5,
          color: '#94a3b8', textTransform: 'uppercase',
          letterSpacing: '0.06em',
        }}>{tag}</span>
      </div>
      {children}
    </div>
  );
}

function TBToken({ children, tone }) {
  const [bg, fg] = TB_TOKEN_TONES[tone] || ['#f1f5f9', '#475569'];
  return (
    <span style={{
      display: 'inline-block', padding: '0 4px', borderRadius: 4,
      background: bg, color: fg, fontWeight: 700,
    }}>{children}</span>
  );
}

function TBCodeLine({ line, index, tokenTones = {} }) {
  const tokens = Object.keys(tokenTones).sort((a, b) => b.length - a.length);
  const pieces = [];
  let i = 0;

  while (i < line.length) {
    const token = tokens.find((candidate) => line.startsWith(candidate, i));
    if (token) {
      pieces.push({ text: token, tone: tokenTones[token] });
      i += token.length;
    } else {
      pieces.push({ text: line[i] });
      i += 1;
    }
  }

  return (
    <div style={{
      display: 'flex', gap: 8, alignItems: 'center',
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 13, color: '#334155', lineHeight: 1.75,
    }}>
      <span style={{ width: 18, textAlign: 'right', color: '#94a3b8' }}>{index + 1}</span>
      <span>
        {pieces.map((piece, idx) => piece.tone
          ? <TBToken key={`${piece.text}-${idx}`} tone={piece.tone}>{piece.text}</TBToken>
          : <React.Fragment key={`${piece.text}-${idx}`}>{piece.text}</React.Fragment>)}
      </span>
    </div>
  );
}

function TBMemoryMini({ rows }) {
  return (
    <div style={{
      border: '1px solid #dbe4ef', borderRadius: 7, overflow: 'hidden',
      background: '#fff', marginTop: 10,
    }}>
      <div style={{
        display: 'grid', gridTemplateColumns: 'minmax(0, 1.7fr) minmax(0, 0.65fr) minmax(0, 0.65fr)', columnGap: 6,
        padding: '5px 8px', background: '#f8fafc',
        fontSize: 8.5, textTransform: 'uppercase', letterSpacing: '0.08em',
        color: '#94a3b8', fontWeight: 800,
      }}>
        <span>Name</span><span>Type</span><span>Value</span>
      </div>
      {rows.map((row) => (
        <div key={row.name} style={{
          display: 'grid', gridTemplateColumns: 'minmax(0, 1.7fr) minmax(0, 0.65fr) minmax(0, 0.65fr)', columnGap: 6,
          padding: '6px 8px', borderTop: '1px solid #edf2f7',
          fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
          color: '#334155',
        }}>
          <strong style={{ minWidth: 0, overflowWrap: 'anywhere' }}>{row.name}</strong>
          <span style={{ color: '#64748b' }}>{row.type}</span>
          <span style={{
            color: row.value === 'true' ? '#059669' : row.value === 'false' ? '#dc2626' : '#334155',
            fontWeight: 800,
          }}>{row.value}</span>
        </div>
      ))}
    </div>
  );
}

function TBExamplePreview({ cycle }) {
  return (
    <div style={{
      height: '100%', padding: 14, background: '#fbfdff',
      display: 'grid', gridTemplateRows: 'auto 1fr auto', gap: 9,
      fontFamily: "'Source Sans 3', sans-serif",
    }}>
      <div>
        <div style={{
          fontSize: 9, fontWeight: 800, color: '#2563eb',
          textTransform: 'uppercase', letterSpacing: '0.08em',
        }}>Run first</div>
        <div style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>{cycle.shortTitle}</div>
      </div>
      <div style={{
        border: '1px solid #e2e8f0', background: '#fff', borderRadius: 7,
        padding: '10px 8px',
      }}>
        {cycle.code.map((line, i) => (
          <TBCodeLine key={`${line}-${i}`} line={line} index={i} tokenTones={cycle.tokenTones} />
        ))}
      </div>
      <TBMemoryMini rows={cycle.memory} />
    </div>
  );
}

function TBShortCheck({ cycle }) {
  return (
    <div style={{
      height: '100%', padding: 14, background: '#fffbeb',
      fontFamily: "'Source Sans 3', sans-serif",
    }}>
      <div style={{
        fontSize: 9, fontWeight: 800, color: '#b45309',
        textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 7,
      }}>Predict</div>
      <div style={{ fontSize: 13, lineHeight: 1.35, fontWeight: 800, color: '#1e293b', marginBottom: 10 }}>
        {cycle.check.prompt}
      </div>
      <div style={{ display: 'grid', gap: 7 }}>
        {cycle.check.choices.map((choice, i) => (
          <div key={choice} style={{
            border: i === cycle.check.answer ? '1px solid #f59e0b' : '1px solid #fde68a',
            background: i === cycle.check.answer ? '#fef3c7' : '#fff7ed',
            borderRadius: 6, padding: '7px 9px',
            display: 'flex', alignItems: 'center', gap: 7,
            fontSize: 12.5, color: '#475569',
          }}>
            <span style={{
              width: 14, height: 14, borderRadius: '50%',
              border: '2px solid #f59e0b',
              background: i === cycle.check.answer ? '#f59e0b' : '#fff',
              flexShrink: 0,
            }} />
            {choice}
          </div>
        ))}
      </div>
    </div>
  );
}

function TBTextWalkthrough({ cycle }) {
  return (
    <div style={{
      height: '100%', padding: 14, background: '#f0fdf4',
      fontFamily: "'Source Sans 3', sans-serif", overflow: 'hidden',
    }}>
      <div style={{
        fontSize: 9, fontWeight: 800, color: '#047857',
        textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 7,
      }}>Teach</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 9 }}>
        {cycle.vocab.map((word) => (
          <span key={word} style={{
            borderRadius: 4, padding: '2px 6px', background: '#dcfce7',
            color: '#047857', fontSize: 10.5, fontWeight: 800,
          }}>{word}</span>
        ))}
      </div>
      <div style={{ display: 'grid', gap: 7 }}>
        {cycle.text.map((point) => (
          <p key={point} style={{
            margin: 0, fontSize: 12.5, lineHeight: 1.35, color: '#334155',
          }}>{point}</p>
        ))}
      </div>
    </div>
  );
}

function TBTransferCheck({ cycle }) {
  return (
    <div style={{
      height: '100%', padding: 14, background: '#faf5ff',
      fontFamily: "'Source Sans 3', sans-serif",
    }}>
      <div style={{
        fontSize: 9, fontWeight: 800, color: '#7c3aed',
        textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8,
      }}>Transfer</div>
      <div style={{ display: 'grid', gap: 8 }}>
        {cycle.final.map((item, i) => (
          <div key={item} style={{
            border: '1px solid #e9d5ff', background: '#fff',
            borderRadius: 7, padding: '8px 9px',
            display: 'grid', gridTemplateColumns: '22px 1fr', gap: 7,
            fontSize: 12.5, lineHeight: 1.35, color: '#334155',
          }}>
            <span style={{
              width: 20, height: 20, borderRadius: '50%',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              background: '#ede9fe', color: '#6d28d9',
              fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, fontSize: 10,
            }}>{i + 1}</span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TBCycleButton({ cycle, active, onClick }) {
  return (
    <button type="button" onClick={onClick} style={{
      border: active ? '1px solid #2563eb' : '1px solid #dbe4ef',
      background: active ? '#eff6ff' : '#fff',
      borderRadius: 7, padding: '9px 10px', textAlign: 'left',
      cursor: 'pointer', display: 'grid', gap: 5,
      boxShadow: active ? '0 1px 7px rgba(37,99,235,0.13)' : 'none',
    }}>
      <span style={{
        fontSize: 9, fontWeight: 800, color: active ? '#2563eb' : '#94a3b8',
        textTransform: 'uppercase', letterSpacing: '0.08em',
      }}>Cycle {cycle.n}</span>
      <span style={{ fontSize: 12.5, fontWeight: 800, color: '#1e293b', lineHeight: 1.2 }}>
        {cycle.title}
      </span>
      <span style={{ fontSize: 11.5, lineHeight: 1.3, color: '#64748b' }}>
        {cycle.behaviors.join(' + ')}
      </span>
    </button>
  );
}

function TBExampleFirstCycleFlow({ title, kicker, intro, cycles }) {
  const [active, setActive] = React.useState(0);
  const cycle = cycles[active];

  return (
    <TBFlowShell kicker={kicker} title={title}>
      <div style={{
        height: '100%', display: 'grid', gridTemplateColumns: '250px 1fr',
        background: '#fafbfc', minHeight: 0,
      }}>
        <div style={{
          borderRight: '1px solid #e2e6ee', background: '#fff',
          padding: 14, display: 'flex', flexDirection: 'column', gap: 10,
        }}>
          <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.35, color: '#475569' }}>
            {intro}
          </p>
          <div style={{ display: 'grid', gap: 8 }}>
            {cycles.map((item, i) => (
              <TBCycleButton
                key={item.title}
                cycle={item}
                active={i === active}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
        <div style={{ minHeight: 0, display: 'grid', gridTemplateRows: 'auto 1fr' }}>
          <div style={{
            padding: '10px 16px', borderBottom: '1px solid #e2e6ee',
            background: '#fff', display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
              color: '#2563eb', background: '#dbeafe', padding: '3px 7px',
              borderRadius: 4, fontWeight: 800,
            }}>cycle {cycle.n}</span>
            <span style={{ fontSize: 14, fontWeight: 800, color: '#1e293b' }}>{cycle.title}</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', minHeight: 0 }}>
            <TBFlowStage
              n={1}
              title="Run the example"
              tag="example first"
              tone={TB_STAGE_TONES.example}
              note="Students inspect the behavior before the explanation names it."
            >
              <TBNativePreview height={280}>
                <TBExamplePreview cycle={cycle} />
              </TBNativePreview>
            </TBFlowStage>
            <TBFlowStage
              n={2}
              title="Make a prediction"
              tag="short quiz"
              tone={TB_STAGE_TONES.check}
              note="A narrow check makes the student commit to the observed state."
            >
              <TBNativePreview height={280}>
                <TBShortCheck cycle={cycle} />
              </TBNativePreview>
            </TBFlowStage>
            <TBFlowStage
              n={3}
              title="Name the behavior"
              tag="embedded text"
              tone={TB_STAGE_TONES.text}
              note="The prose is short and points back to the same example."
            >
              <TBNativePreview height={280}>
                <TBTextWalkthrough cycle={cycle} />
              </TBNativePreview>
            </TBFlowStage>
            <TBFlowStage
              n={4}
              title="Transfer it"
              tag="cycle check"
              tone={TB_STAGE_TONES.transfer}
              note="The closing check asks for translation, state, or nearby code."
            >
              <TBNativePreview height={280}>
                <TBTransferCheck cycle={cycle} />
              </TBNativePreview>
            </TBFlowStage>
          </div>
        </div>
      </div>
    </TBFlowShell>
  );
}

function tbInitialJourneyState() {
  return { active: 0, highestUnlocked: 0 };
}

function tbJourneyTransition(state, event, pageCount) {
  const lastIndex = Math.max(0, pageCount - 1);
  const current = {
    active: Math.max(0, Math.min(lastIndex, state.active)),
    highestUnlocked: Math.max(0, Math.min(lastIndex, state.highestUnlocked)),
  };

  if (event.type === 'next') {
    const next = Math.min(lastIndex, current.active + 1);
    return { active: next, highestUnlocked: Math.max(current.highestUnlocked, next) };
  }
  if (event.type === 'back') {
    return { ...current, active: Math.max(0, current.active - 1) };
  }
  if (
    event.type === 'select' &&
    Number.isInteger(event.index) &&
    event.index >= 0 &&
    event.index <= current.highestUnlocked
  ) {
    return { ...current, active: event.index };
  }
  return current;
}

function tbJourneyStepLocked(state, index) {
  return index > state.highestUnlocked;
}

function tbJourneyProgress(pages, active) {
  const safePages = Array.isArray(pages) && pages.length ? pages : [{}];
  const safeActive = Math.max(0, Math.min(safePages.length - 1, active || 0));
  const current = safePages[safeActive] || {};
  const phaseCount = safePages.reduce((highest, item) => (
    Math.max(highest, Number(item.phaseNumber) || 0)
  ), 0) || 1;

  return {
    phaseNumber: Number(current.phaseNumber) || safeActive + 1,
    phaseCount,
    phaseTitle: current.phaseTitle || current.kicker || current.title || 'Lesson',
    stepNumber: Number(current.phaseStepNumber ?? current.stepNumber) || 1,
    stepCount: Number(current.phaseStepCount ?? current.stepCount) || 1,
    overallPosition: safeActive + 1,
    overallCount: safePages.length,
  };
}

function tbActionPresentation(authoredLabel, actionRole = 'primary') {
  const raw = String(authoredLabel || '').trim();
  const rules = actionRole === 'back'
    ? [{ label: 'Back', pattern: /^(?:back|previous(?:\s+(?:line|view))?)(?:\s*[:—-]\s*|\s+)?/i }]
    : [
      { label: 'Run line', pattern: /^run(?:\s+next)?\s+line(?:\s*[:—-]\s*|\s+)?/i },
      { label: 'Check', pattern: /^check(?:\s*[:—-]\s*|\s+)?/i },
      { label: 'Try again', pattern: /^(?:try again|retry)(?:\s*[:—-]\s*|\s+)?/i },
      { label: 'Reveal', pattern: /^(?:reveal|show(?:\s+(?:the\s+)?(?:answer|model answer))?)(?:\s*[:—-]\s*|\s+)?/i },
      { label: 'Continue', pattern: /^(?:continue|next)(?:\s*[:—-]\s*|\s+)?/i },
    ];
  const fallbackLabel = actionRole === 'back' ? 'Back' : 'Continue';
  const rule = rules.find(candidate => candidate.pattern.test(raw));
  const label = rule?.label || fallbackLabel;
  const detail = rule ? raw.replace(rule.pattern, '').trim() : raw;

  return {
    label,
    detail,
    ariaLabel: detail ? `${label}: ${detail}` : label,
  };
}

function TBPageSequence({ title, kicker, chapterNav, lessonRelease, pages, learningTarget, availableSyntax, lessonSelector, lessonDirectoryCount = 0 }) {
  const [journey, setJourney] = React.useState(tbInitialJourneyState);
  const { active, highestUnlocked } = journey;
  const [pageControlsState, setPageControlsState] = React.useState({ active: 0, controls: {} });
  const [pageSteps, setPageSteps] = React.useState({});
  const [stagesOpen, setStagesOpen] = React.useState(false);
  const [lessonSelectorOpen, setLessonSelectorOpen] = React.useState(false);
  const contentRef = React.useRef(null);
  const stagesTriggerRef = React.useRef(null);
  const page = pages[active];
  const PageComponent = page.component;
  const stepCount = page.stepCount || 1;
  const currentStep = Math.min(pageSteps[page.id] || 0, stepCount - 1);
  const hasInternalSteps = stepCount > 1;
  const atLastStep = currentStep >= stepCount - 1;

  const goPrevPage = React.useCallback(() => {
    setJourney(prev => tbJourneyTransition(prev, { type: 'back' }, pages.length));
  }, [pages.length]);
  const goNextPage = React.useCallback(() => {
    setJourney(prev => tbJourneyTransition(prev, { type: 'next' }, pages.length));
  }, [pages.length]);
  const registerControls = React.useCallback((controls) => {
    setPageControlsState({ active, controls: controls || {} });
  }, [active]);

  const setCurrentStep = React.useCallback((nextStep) => {
    setPageSteps(prev => {
      const raw = typeof nextStep === 'function' ? nextStep(prev[page.id] || 0) : nextStep;
      const bounded = Math.max(0, Math.min(stepCount - 1, raw));
      return { ...prev, [page.id]: bounded };
    });
  }, [page.id, stepCount]);

  const goPrev = React.useCallback(() => {
    if (hasInternalSteps && currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      return;
    }
    goPrevPage();
  }, [currentStep, goPrevPage, hasInternalSteps, setCurrentStep]);

  const goNext = React.useCallback(() => {
    if (hasInternalSteps && !atLastStep) {
      setCurrentStep(prev => prev + 1);
      return;
    }
    goNextPage();
  }, [atLastStep, goNextPage, hasInternalSteps, setCurrentStep]);

  const sequence = React.useMemo(() => ({
    active,
    highestUnlocked,
    pageCount: pages.length,
    currentStep,
    stepCount,
    isFirst: active === 0,
    isLast: active === pages.length - 1,
    goPrevPage,
    goNextPage,
    setCurrentStep,
    registerControls,
  }), [active, currentStep, highestUnlocked, pages.length, registerControls, goNextPage, goPrevPage, setCurrentStep, stepCount]);

  const pageControls = pageControlsState.active === active ? pageControlsState.controls : {};
  const hidePrimaryAction = pageControls.hidePrimaryAction === true;
  const defaultCanBack = hasInternalSteps ? currentStep > 0 || active > 0 : active > 0;
  const defaultCanNext = hasInternalSteps ? active < pages.length - 1 || !atLastStep : active < pages.length - 1;
  const defaultBackLabel = 'Back';
  const defaultNextLabel = hasInternalSteps && !atLastStep
    ? 'Run line'
    : 'Continue';
  const defaultStatus = hasInternalSteps ? `${currentStep} of ${stepCount - 1}` : `${active + 1} of ${pages.length}`;
  const canBack = pageControls.canBack ?? defaultCanBack;
  const canNext = pageControls.canNext ?? defaultCanNext;
  const backLabel = pageControls.backLabel || defaultBackLabel;
  const nextLabel = pageControls.nextLabel || defaultNextLabel;
  const statusLabel = pageControls.status || defaultStatus;
  const runPrev = pageControls.onBack || goPrev;
  const runNext = pageControls.onNext || goNext;
  const progress = React.useMemo(() => tbJourneyProgress(pages, active), [active, pages]);
  const backAction = React.useMemo(
    () => tbActionPresentation(backLabel, 'back'),
    [backLabel],
  );
  const nextAction = React.useMemo(
    () => tbActionPresentation(nextLabel, 'primary'),
    [nextLabel],
  );

  React.useLayoutEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
      contentRef.current.scrollLeft = 0;
    }
    setLessonSelectorOpen(false);
    setStagesOpen(false);
  }, [active]);

  return (
    <TBFlowShell
      kicker={kicker}
      title={title}
      chapterNav={chapterNav}
      lessonRelease={lessonRelease}
      lessonSelector={lessonSelector}
      lessonDirectoryCount={lessonDirectoryCount}
      lessonSelectorOpen={lessonSelectorOpen}
      onToggleLessonSelector={() => setLessonSelectorOpen(prev => !prev)}
    >
      <style>{`
        .tb-page-sequence-frame {
          height: 100%;
          display: grid;
          grid-template-rows: minmax(0, 1fr) auto;
          background: #fafbfc;
          min-height: 0;
          position: relative;
        }

        .tb-page-sequence-content {
          min-height: 0;
          overflow: auto;
          background: #fff;
        }

        .tb-page-sequence-page {
          height: 100%;
          min-height: 100%;
        }

        .tb-page-sequence-footer {
          border-top: 1px solid #e2e6ee;
          background: #fff;
          padding: 8px 10px;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(244px, 320px);
          gap: 10px;
          align-items: center;
          min-width: 0;
        }

        .tb-page-sequence-progress {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 6px 10px;
          align-items: center;
          min-width: 0;
        }

        .tb-page-sequence-progress-copy {
          min-width: 0;
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 2px 8px;
        }

        .tb-page-sequence-progress-phase {
          color: #2563eb;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .tb-page-sequence-progress-title {
          min-width: 0;
          color: #1e293b;
          font-size: 12px;
          line-height: 1.2;
          overflow-wrap: anywhere;
        }

        .tb-page-sequence-progress-step {
          color: #64748b;
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px;
          font-weight: 700;
        }

        .tb-page-sequence-progress-track {
          grid-column: 1 / -1;
          height: 4px;
          overflow: hidden;
          border-radius: 999px;
          background: #e2e8f0;
        }

        .tb-page-sequence-progress-value {
          display: block;
          height: 100%;
          border-radius: inherit;
          background: #2563eb;
          transition: width 160ms ease;
        }

        .tb-page-sequence-stages-trigger,
        .tb-page-syntax-trigger {
          border: 1px solid #bfdbfe;
          border-radius: 6px;
          background: #eff6ff;
          color: #1d4ed8;
          padding: 5px 10px;
          font-size: 11px;
          font-weight: 850;
          cursor: pointer;
        }

        .tb-page-sequence-stages-trigger {
          min-height: 31px;
          white-space: normal;
        }

        .tb-page-sequence-tabs {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr));
          gap: 7px;
          width: 100%;
          min-width: 0;
          max-height: min(38vh, 300px);
          overflow-x: hidden;
          overflow-y: auto;
          padding: 8px;
          border: 1px solid #dbe4ef;
          border-radius: 8px;
          background: #f8fafc;
        }

        .tb-page-sequence-tab {
          width: 100%;
          min-width: 0;
          border-radius: 7px;
          padding: 6px 9px;
          text-align: left;
          cursor: pointer;
          display: grid;
          gap: 2px;
          overflow-wrap: anywhere;
        }

        .tb-page-sequence-tab:disabled {
          cursor: not-allowed;
        }

        .tb-page-sequence-tab-title {
          font-size: 11.8px;
          font-weight: 800;
          line-height: 1.1;
          color: #1e293b;
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .tb-page-sequence-tab-lock {
          max-width: 148px;
          color: #64748b;
          font-size: 9px;
          font-weight: 700;
          line-height: 1.15;
          white-space: normal;
        }

        .tb-page-sequence-tab-state {
          color: #166534;
          font-size: 9px;
          font-weight: 800;
          line-height: 1.15;
        }

        .tb-page-sequence-controls {
          display: grid;
          grid-template-columns: repeat(2, minmax(92px, 1fr));
          grid-template-rows: auto auto;
          align-items: center;
          gap: 5px 8px;
          justify-content: end;
          width: 100%;
          min-width: 0;
        }

        .tb-page-sequence-controls-secondary-only {
          grid-template-columns: minmax(92px, 1fr);
        }

        .tb-page-sequence-control-status {
          grid-column: 1 / -1;
          justify-self: stretch;
          max-width: 100%;
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px;
          font-weight: 700;
          color: #64748b;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 7px;
          padding: 3px 8px;
          white-space: normal;
          overflow-wrap: anywhere;
          text-align: center;
        }

        .tb-page-sequence-action-detail {
          color: #475569;
          font-family: 'Source Sans 3', sans-serif;
          font-weight: 650;
        }

        .tb-page-sequence-control-button {
          width: 100%;
          min-height: 31px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .tb-page-syntax-trigger {
          min-height: 29px;
        }

        @media (max-width: 680px) {
          .tb-page-sequence-footer {
            grid-template-columns: 1fr;
            gap: 6px;
            padding: 6px 8px 7px;
          }

          .tb-page-sequence-controls {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 5px;
          }

          .tb-page-sequence-controls-secondary-only {
            grid-template-columns: minmax(0, 1fr);
          }

          .tb-page-sequence-tabs {
            grid-template-columns: 1fr;
            max-height: min(42vh, 320px);
          }

          .tb-page-sequence-control-button {
            min-height: 30px;
            padding-left: 7px !important;
            padding-right: 7px !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tb-page-sequence-progress-value { transition: none; }
        }
      `}</style>
      <div className="tb-page-sequence-frame">
        <div ref={contentRef} className="tb-page-sequence-content">
          <div className="tb-page-sequence-page">
            {PageComponent ? <PageComponent sequence={sequence} /> : page.element}
          </div>
        </div>
        <footer className="tb-page-sequence-footer">
          <section className="tb-page-sequence-progress" aria-label="Lesson progress">
            <div className="tb-page-sequence-progress-copy">
              <span className="tb-page-sequence-progress-phase">
                Phase {progress.phaseNumber} of {progress.phaseCount}
              </span>
              <strong className="tb-page-sequence-progress-title">{progress.phaseTitle}</strong>
              <span className="tb-page-sequence-progress-step">
                Step {progress.stepNumber} of {progress.stepCount}
              </span>
            </div>
            <button
              ref={stagesTriggerRef}
              type="button"
              className="tb-page-sequence-stages-trigger"
              aria-expanded={stagesOpen}
              aria-controls="tb-page-sequence-all-stages"
              onClick={() => setStagesOpen(open => !open)}
            >
              All stages
            </button>
            <div
              className="tb-page-sequence-progress-track"
              role="progressbar"
              aria-label={`Current stage position: ${progress.overallPosition} of ${progress.overallCount}`}
              aria-valuemin="1"
              aria-valuemax={progress.overallCount}
              aria-valuenow={progress.overallPosition}
            >
              <span
                className="tb-page-sequence-progress-value"
                style={{ width: `${(progress.overallPosition / progress.overallCount) * 100}%` }}
              />
            </div>
          </section>
          <section className={`tb-page-sequence-controls${hidePrimaryAction ? ' tb-page-sequence-controls-secondary-only' : ''}`} aria-label="Lesson actions">
            <span className="tb-page-sequence-control-status">
              {backAction.detail && (
                <span className="tb-page-sequence-action-detail">Back: {backAction.detail} · </span>
              )}
              <span>{statusLabel}</span>
              {!hidePrimaryAction && nextAction.detail && (
                <span className="tb-page-sequence-action-detail"> · {nextAction.label}: {nextAction.detail}</span>
              )}
            </span>
            <button
              type="button"
              disabled={!canBack}
              onClick={runPrev}
              aria-label={backAction.ariaLabel}
              className="tb-page-sequence-control-button"
              style={{
                border: '1px solid #dbe4ef', borderRadius: 5,
                background: '#fff', color: '#475569', padding: '6px 10px',
                fontSize: 11.5, fontWeight: 700, opacity: canBack ? 1 : 0.35,
                cursor: canBack ? 'pointer' : 'default',
              }}
            >
              {backAction.label}
            </button>
            {!hidePrimaryAction && (
              <button
                type="button"
                disabled={!canNext}
                onClick={runNext}
                aria-label={nextAction.ariaLabel}
                className="tb-page-sequence-control-button"
                style={{
                  border: 'none', borderRadius: 5,
                  background: '#2563eb', color: '#fff', padding: '6px 12px',
                  fontSize: 11.5, fontWeight: 700, opacity: canNext ? 1 : 0.4,
                  cursor: canNext ? 'pointer' : 'default',
                }}
              >
                {nextAction.label}
              </button>
            )}
          </section>
          {stagesOpen && (
            <nav
              id="tb-page-sequence-all-stages"
              className="tb-page-sequence-tabs"
              aria-label="All lesson stages"
            >
              {pages.map((item, i) => {
                const itemStepCount = item.stepCount || 1;
                const itemStep = Math.min(pageSteps[item.id] || 0, itemStepCount - 1);
                const itemHasSteps = itemStepCount > 1;
                const locked = tbJourneyStepLocked(journey, i);
                const completed = i < highestUnlocked;
                const current = i === active;
                const lockReason = locked
                  ? `Complete ${pages[i - 1].title} to unlock this Step.`
                  : null;
                const journeyLabel = item.phaseNumber && item.phaseStepNumber
                  ? `Phase ${item.phaseNumber}: ${item.phaseTitle}, Step ${item.phaseStepNumber} of ${item.phaseStepCount}`
                  : item.kicker || `Page ${i + 1}`;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="tb-page-sequence-tab"
                    disabled={locked}
                    aria-disabled={locked ? 'true' : undefined}
                    aria-current={current ? 'step' : undefined}
                    data-journey-state={locked ? 'unavailable' : current && completed ? 'current completed' : current ? 'current' : completed ? 'completed' : 'available'}
                    aria-label={`${journeyLabel}: ${item.title}. ${current ? 'Current Step. ' : ''}${completed ? 'Completed Step. ' : ''}${lockReason || ''}`.trim()}
                    onClick={() => {
                      setJourney(prev => tbJourneyTransition(prev, { type: 'select', index: i }, pages.length));
                      setStagesOpen(false);
                      window.requestAnimationFrame(() => stagesTriggerRef.current?.focus());
                    }}
                    style={{
                      border: i === active ? '1px solid #2563eb' : '1px solid #dbe4ef',
                      background: i === active ? '#eff6ff' : locked ? '#f8fafc' : '#fff',
                      opacity: locked ? 0.58 : 1,
                    }}
                  >
                    <span style={{
                      fontSize: 8.5, fontWeight: 800, color: i === active ? '#2563eb' : '#94a3b8',
                      textTransform: 'uppercase', letterSpacing: '0.08em',
                    }}>
                      {item.phaseNumber && item.phaseStepNumber
                        ? `Phase ${item.phaseNumber} · Step ${item.phaseStepNumber}/${item.phaseStepCount}`
                        : item.kicker || `Page ${i + 1}`}
                    </span>
                    <span className="tb-page-sequence-tab-title">
                      {item.title}
                    </span>
                    {completed && <span className="tb-page-sequence-tab-state">Completed Step</span>}
                    {locked && <span className="tb-page-sequence-tab-lock">Complete prior Step</span>}
                    {itemHasSteps && (
                      <span style={{
                        display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 6,
                        alignItems: 'center', marginTop: 2,
                      }}>
                        <span style={{
                          fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
                          color: i === active ? '#2563eb' : '#94a3b8', fontWeight: 700,
                          whiteSpace: 'nowrap',
                        }}>progress {itemStep}/{itemStepCount - 1}</span>
                        <span style={{ display: 'flex', gap: 2 }}>
                          {Array.from({ length: itemStepCount }).map((_, dotIndex) => (
                            <span key={dotIndex} style={{
                              width: 7, height: 3, borderRadius: 999,
                              background: dotIndex <= itemStep
                                ? i === active ? '#2563eb' : '#94a3b8'
                                : '#dbe4ef',
                            }} />
                          ))}
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          )}
        </footer>
      </div>
    </TBFlowShell>
  );
}

function TBInlineCycleReadingPage({ title, intro, cycles }) {
  return (
    <div style={{
      height: '100%', overflow: 'auto', background: '#fff',
      fontFamily: "'Source Sans 3', sans-serif",
    }}>
      <div style={{ maxWidth: 920, margin: '0 auto', padding: '22px 30px 30px' }}>
        <div style={{
          fontSize: 10, fontWeight: 800, textTransform: 'uppercase',
          letterSpacing: '0.08em', color: '#2563eb',
          marginBottom: 6,
        }}>Written Section</div>
        <h2 style={{ margin: 0, fontSize: 24, lineHeight: 1.1, color: '#0f172a' }}>{title}</h2>
        <p style={{ margin: '8px 0 20px', fontSize: 14.5, lineHeight: 1.6, color: '#475569' }}>
          {intro}
        </p>
        <div style={{ display: 'grid', gap: 20 }}>
          {cycles.map((cycle) => (
            <section key={cycle.title} style={{
              borderTop: '1px solid #e2e8f0', paddingTop: 18,
              display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 330px',
              gap: 18, alignItems: 'start',
            }}>
              <div>
                <div style={{
                  display: 'inline-block', marginBottom: 7,
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
                  color: '#2563eb', background: '#dbeafe',
                  borderRadius: 4, padding: '2px 7px', fontWeight: 800,
                }}>cycle {cycle.n}</div>
                <h3 style={{ margin: 0, fontSize: 18, lineHeight: 1.2, color: '#1e293b' }}>
                  {cycle.title}
                </h3>
                <ul style={{
                  margin: '10px 0 12px', paddingLeft: 18,
                  fontSize: 13.5, lineHeight: 1.45, color: '#475569',
                }}>
                  {cycle.behaviors.map((behavior) => <li key={behavior}>{behavior}</li>)}
                </ul>
                <div style={{ display: 'grid', gap: 8 }}>
                  {cycle.text.map((point) => (
                    <p key={point} style={{ margin: 0, fontSize: 14, lineHeight: 1.58, color: '#334155' }}>
                      {point}
                    </p>
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                <TBNativePreview height={220}>
                  <TBExamplePreview cycle={cycle} />
                </TBNativePreview>
                <TBNativePreview height={180}>
                  <TBShortCheck cycle={cycle} />
                </TBNativePreview>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function TBQuizFrame({ title, kicker = 'Quiz', prompt, children }) {
  return (
    <div style={{
      minHeight: '100%', display: 'flex', flexDirection: 'column',
      background: '#fff', fontFamily: "'Source Sans 3', sans-serif",
    }}>
      <div style={{
        height: 44, display: 'flex', alignItems: 'center', gap: 10,
        padding: '0 18px', borderBottom: '1px solid #e2e6ee',
        background: '#fff', flexShrink: 0,
      }}>
        <span style={{
          fontSize: 9.5, fontWeight: 800, textTransform: 'uppercase',
          letterSpacing: '0.08em', color: '#92400e',
          background: '#fef3c7', padding: '2px 8px', borderRadius: 3,
        }}>{kicker}</span>
        <span style={{ fontSize: 14, fontWeight: 800, color: '#1e293b' }}>{title}</span>
      </div>
      {prompt && (
        <div style={{
          padding: '10px 18px', background: '#fffbeb',
          borderBottom: '1px solid #fde68a',
          color: '#78350f', fontSize: 13.5, lineHeight: 1.45,
        }}>{prompt}</div>
      )}
      <div style={{ flex: 1, minHeight: 0, padding: 18 }}>
        {children}
      </div>
    </div>
  );
}

function TBTranslationCheck({ rows }) {
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      {rows.map((row, i) => (
        <div key={row.code} style={{
          border: '1px solid #e2e8f0', borderRadius: 8,
          display: 'grid', gridTemplateColumns: 'minmax(180px, 0.55fr) 1fr',
          overflow: 'hidden', background: '#fff',
        }}>
          <div style={{
            padding: 12, borderRight: '1px solid #e2e8f0',
            background: '#f8fafc',
            fontFamily: "'JetBrains Mono', monospace", fontSize: 13,
            color: '#334155',
          }}>
            <span style={{ color: '#94a3b8', marginRight: 8 }}>{i + 1}</span>{row.code}
          </div>
          <div style={{ padding: 12, fontSize: 13.5, lineHeight: 1.45, color: '#475569' }}>
            {row.answer}
          </div>
        </div>
      ))}
    </div>
  );
}

function TBStateTableCheck({ code, columns, rows }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '330px 1fr', gap: 16, alignItems: 'start' }}>
      <div style={{
        border: '1px solid #e2e8f0', borderRadius: 8, padding: 12,
        background: '#f8fafc',
      }}>
        {code.map((line, i) => (
          <TBCodeLine key={line} line={line} index={i} tokenTones={{ bool: 'type', true: 'value', false: 'value' }} />
        ))}
      </div>
      <div style={{ border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: `70px repeat(${columns.length}, 1fr)`,
          background: '#f8fafc', borderBottom: '1px solid #e2e8f0',
        }}>
          <div style={{ padding: 8, fontSize: 10, color: '#94a3b8', fontWeight: 800 }}>After</div>
          {columns.map(col => (
            <div key={col} style={{ padding: 8, fontSize: 10, color: '#94a3b8', fontWeight: 800 }}>{col}</div>
          ))}
        </div>
        {rows.map((row) => (
          <div key={row.after} style={{
            display: 'grid', gridTemplateColumns: `70px repeat(${columns.length}, 1fr)`,
            borderTop: '1px solid #f1f5f9',
            fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
          }}>
            <div style={{ padding: 8, color: '#64748b' }}>{row.after}</div>
            {columns.map(col => (
              <div key={col} style={{
                padding: 8, color: row[col] === '—' ? '#cbd5e1' : '#334155',
                fontWeight: row[col] === '—' ? 400 : 700,
              }}>{row[col]}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function TBWriteCodeCheck({ prompts }) {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {prompts.map((item, i) => (
        <div key={item.prompt} style={{
          border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden',
          display: 'grid', gridTemplateColumns: '1fr minmax(240px, 0.62fr)',
        }}>
          <div style={{ padding: 13, fontSize: 13.5, lineHeight: 1.45, color: '#334155' }}>
            <strong style={{ color: '#1e293b' }}>{i + 1}. </strong>{item.prompt}
          </div>
          <div style={{
            padding: 13, background: '#f8fafc', borderLeft: '1px solid #e2e8f0',
            fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5,
            color: '#2563eb',
          }}>{item.answer}</div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, {
  TB_STAGE_TONES,
  TB_TOKEN_TONES,
  FUNCS_BETA_RELEASE_STATUS,
  funcsBetaReleaseStatus,
  funcsBetaIsReleased,
  tbLessonDirectoryCount,
  tbHandleLessonDirectoryKeyDown,
  TBLessonDirectoryModal,
  TBChapterNavLink,
  TBChapterStrip,
  TBFlowShell,
  TBFlowStep,
  TBMiniPreview,
  TBNativePreview,
  TBFlowStage,
  TBToken,
  TBCodeLine,
  TBMemoryMini,
  TBExamplePreview,
  TBShortCheck,
  TBTextWalkthrough,
  TBTransferCheck,
  TBCycleButton,
  TBExampleFirstCycleFlow,
  tbInitialJourneyState,
  tbJourneyTransition,
  tbJourneyStepLocked,
  tbJourneyProgress,
  tbActionPresentation,
  TBPageSequence,
  TBInlineCycleReadingPage,
  TBQuizFrame,
  TBTranslationCheck,
  TBStateTableCheck,
  TBWriteCodeCheck,
});
