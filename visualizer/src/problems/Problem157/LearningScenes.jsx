// Guided-learning scenes for Problem 157. Every picture is drawn from the frames of the same run the walkthrough uses.
// The scene ids are local to this file; the shared guide wiring can map them to stages later.

const PHASE_FOR_SCENE = {
  'impl-start': 'start',
  'impl-read4': 'read4',
  'impl-copy': 'copy',
  'impl-end': 'end',
  'impl-done': 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty answer and the file pointer at the beginning. read4 is the only way to reach the file.',
  'impl-read4': 'Call read4 into a four-slot buffer. It returns how many characters it wrote and moves the hidden file pointer past them.',
  'impl-copy': 'Copy only as many characters as are still needed. The copy never takes more than read4 returned, so the answer stops at n.',
  'impl-end': 'A zero or short read4 means the file has no more characters, so the loop stops here.',
  'impl-done': 'The loop has finished, so the answer holds the characters collected in the order they were read.',
}

const SHARED_SCENE_CSS = `
  .rnc-scene{display:flex;flex-direction:column;gap:12px}
  .rnc-scene h4{margin:0 0 6px;font-size:12px}
  .rnc-cells{display:flex;flex-wrap:wrap;gap:4px;align-items:center;min-height:34px}
  .rnc-cell{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:28px;padding:0 4px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:13px}
  .rnc-cell--read{background:#f3f4f6;color:#374151}
  .rnc-cell--unread{color:#9ca3af}
  .rnc-cell--chunk{border:2px solid #0ea5e9;background:#e0f2fe;color:#0c4a6e;font-weight:700}
  .rnc-cell--take{background:#fde68a;border-color:#d97706;color:#0f172a}
  .rnc-cell--copied,.rnc-cell--answer{background:#dcfce7;border-color:#22c55e;color:#166534;font-weight:700}
  .rnc-empty{color:var(--text-muted);font-size:12px}
  .rnc-pointer{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
`

// The hidden file as cells: copied, read (behind the pointer), or still unread. The chunk read4 just returned is outlined.
function FileCells({ file, frame }) {
  const cells = [...file]
  const copied = frame.answer.length
  const inChunk = i => frame.phase !== 'start' && i >= frame.chunkFrom && i < frame.chunkFrom + frame.chunk.length
  return <section aria-label="File">
    <h4>File (read4 reads only through the pointer)</h4>
    {cells.length === 0 ? <span className="rnc-empty">The file is empty.</span> : <div className="rnc-cells">
      {cells.map((ch, i) => {
        const cls = ['rnc-cell', i < copied ? 'rnc-cell--copied' : i < frame.pointer ? 'rnc-cell--read' : 'rnc-cell--unread', inChunk(i) ? 'rnc-cell--chunk' : ''].join(' ')
        return <span key={i} className={cls} title={`index ${i}`}>{ch}</span>
      })}
      {frame.pointer >= cells.length && <span className="rnc-eof">end</span>}
    </div>}
    <p className="rnc-pointer">Pointer at {frame.pointer} of {cells.length}</p>
  </section>
}

// The four-slot buffer from the latest read4 call. A copy step highlights the characters that were taken.
function BufferCells({ frame }) {
  return <section aria-label="Current read4 call">
    <h4>read4 buffer</h4>
    <div className="rnc-cells">
      {frame.k === null ? <span className="rnc-empty">not called yet</span>
        : frame.k === 0 ? <span className="rnc-empty">returned 0</span>
        : [...frame.chunk].map((ch, i) => <span key={i} className={`rnc-cell${frame.phase === 'copy' && i < frame.take ? ' rnc-cell--take' : ' rnc-cell--chunk'}`}>{ch}</span>)}
    </div>
  </section>
}

function AnswerCells({ frame }) {
  const copied = frame.answer.length
  const needed = Math.max(0, frame.n - copied)
  return <section aria-label="Answer">
    <h4>Answer ({copied} of {frame.n} needed{needed > 0 ? `, ${needed} more` : ', complete'})</h4>
    <div className="rnc-cells">
      {copied === 0 ? <span className="rnc-empty">empty</span>
        : [...frame.answer].map((ch, i) => <span key={i} className="rnc-cell rnc-cell--answer">{ch}</span>)}
    </div>
  </section>
}

function StepScene({ file, frame }) {
  return <div className="rnc-scene">
    <FileCells file={file} frame={frame} />
    <BufferCells frame={frame} />
    <AnswerCells frame={frame} />
    <style>{SHARED_SCENE_CSS}</style>
  </div>
}

// One beat per trace frame of the matching phase. The narration is the code-matched "why" from the trace.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  return []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (PHASE_FOR_SCENE[id]) {
    const frames = run.frames.filter(frame => frame.phase === PHASE_FOR_SCENE[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <StepScene file={run.input.file} frame={frame} />
    </li>)}</ol>
  }

  if (id === 'intuition-pointer') {
    // Shows the whole file and the pointer after the first read4 call, using the run itself when it has one.
    const frame = run.frames.find(item => item.phase === 'read4') ?? run.frames[0]
    return <>
      <p>The file is hidden behind read4, so the code never indexes it directly. The pointer records how far reading has gone, and each read4 call can only move it forward.</p>
      <StepScene file={run.input.file} frame={frame} />
    </>
  }

  return <p>{scene.title}</p>
}
