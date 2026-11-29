import IndexedSequence from '../../components/shared/IndexedSequence'

// Unique scene for Problem 151: the character strip with the i and j pointers, and the word list.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ReverseWordsScene({ run, step }) {
  const s = run.input
  const chars = [...s]
  const inWord = index => step.i >= 0 && step.j > step.i && index >= step.i && index < step.j
  return <div className="rwias-scene">
    <section aria-label="Characters">
      <h4>Characters</h4>
      <div className="rwias-chars">
        {chars.map((char, index) => {
          const role = index === step.i ? 'i' : index === step.j ? 'j' : ''
          return <div key={index} className={`rwias-char${inWord(index) ? ' rwias-char--word' : ''}${char === ' ' ? ' rwias-char--space' : ''}`}>
            <small>{role}</small>
            <strong>{char === ' ' ? '␣' : char}</strong>
            <span>{index}</span>
          </div>
        })}
        {step.j >= chars.length && <div className="rwias-char rwias-char--end"><small>{step.i >= chars.length ? 'i' : ''}{step.j === chars.length ? 'j' : ''}</small><strong>end</strong></div>}
      </div>
      <p className="rwias-current">{step.current ? <>Current word: <b>{step.current}</b></> : 'No word in progress'}</p>
    </section>
    <IndexedSequence label={step.phase === 'reverse' || step.phase === 'join' || step.phase === 'done' ? 'Word list (after reverse)' : 'Word list'}
      length={step.words.length} valueAt={index => step.words[index]} active={step.phase === 'append' ? step.words.length - 1 : -1} />
    <style>{`
      .rwias-scene{display:flex;flex-direction:column;gap:12px}
      .rwias-scene h4{margin:0 0 6px;font-size:12px}
      .rwias-chars{display:flex;flex-wrap:wrap;gap:3px}
      .rwias-char{min-width:22px;padding:4px 3px;border:1px solid var(--border);border-radius:4px;text-align:center;font-size:12px;display:flex;flex-direction:column;align-items:center}
      .rwias-char small{min-height:12px;color:#b45309;font-weight:700}
      .rwias-char span{color:var(--text-muted);font-size:10px}
      .rwias-char--word{background:#fef3c7;border-color:#f59e0b;color:#0f172a;}
      .rwias-char--space strong{color:var(--text-muted)}
      .rwias-char--end{min-width:40px}
      .rwias-current{font-size:12px;margin:6px 0 0}
    `}</style>
  </div>
}
