// Unique scene for Problem 336: the word list, the current word split into a prefix and suffix with
// palindrome badges, the reverse lookup, and the pairs found so far. It reads only the frame it is given.
const GREEN = '#22c55e'
const RED = '#ef4444'

function Letters({ text, tone }) {
  if (text === '') return <span className="pp-empty">ε (empty)</span>
  return <span className="pp-letters">{[...text].map((c, index) => <span key={index} className="pp-letter" style={{ borderColor: tone, color: tone }}>{c}</span>)}</span>
}

function Badge({ ok, children }) {
  return <span className="pp-badge" style={{ color: ok ? GREEN : RED, borderColor: ok ? GREEN : RED }}>{children}</span>
}

export default function PalindromePairsScene({ run, step }) {
  const hasSplit = step.k !== null && step.k !== undefined
  const matchCase = step.matchCase
  return <div className="pp-scene">
    <section aria-label="Words">
      <h4>Words</h4>
      <div className="pp-words">
        {run.input.map((word, index) => {
          const active = step.i === index
          return <div key={index} className={`pp-word${active ? ' pp-word--active' : ''}`}>
            <small>{index}</small>{word === '' ? 'ε' : word}
          </div>
        })}
      </div>
    </section>
    {hasSplit && <section aria-label="Current split">
      <h4>Split at position {step.k}</h4>
      <div className="pp-split">
        <div>
          <div className="pp-label">prefix <Badge ok={step.prefixIsPal}>{step.prefixIsPal ? 'palindrome' : 'not palindrome'}</Badge></div>
          <Letters text={step.prefix} tone={step.prefixIsPal ? GREEN : '#64748b'} />
        </div>
        <div>
          <div className="pp-label">suffix <Badge ok={step.suffixIsPal}>{step.suffixIsPal ? 'palindrome' : 'not palindrome'}</Badge></div>
          <Letters text={step.suffix} tone={step.suffixIsPal ? GREEN : '#64748b'} />
        </div>
      </div>
    </section>}
    {matchCase && <section aria-label="Reverse lookup">
      <h4>Reverse lookup ({matchCase === 'prefix' ? 'reverse of suffix' : 'reverse of prefix'})</h4>
      <div className="pp-lookup">
        <Letters text={step.back} tone="#0ea5e9" />
        <span className={step.found ? 'pp-found' : 'pp-missing'}>{step.found ? 'found in the word list' : 'not in the word list'}</span>
      </div>
    </section>}
    <section aria-label="Pairs found">
      <h4>Pairs found ({step.pairs.length})</h4>
      <div className="pp-pairs">
        {step.pairs.length === 0 ? <span className="pp-empty">none yet</span>
          : step.pairs.map(([a, b], index) => {
            const isNew = step.newPair && step.newPair[0] === a && step.newPair[1] === b && index === step.pairs.length - 1
            return <span key={`${a}-${b}-${index}`} className={`pp-pair${isNew ? ' pp-pair--new' : ''}`}>
              ({a}, {b}): {run.input[a] === '' ? 'ε' : run.input[a]} + {run.input[b] === '' ? 'ε' : run.input[b]}
            </span>
          })}
      </div>
    </section>
    <style>{`
      .pp-scene{display:flex;flex-direction:column;gap:12px}
      .pp-scene h4{margin:0 0 6px;font-size:12px}
      .pp-words{display:flex;gap:6px;flex-wrap:wrap}
      .pp-word{padding:6px 10px;border:2px solid var(--border);border-radius:8px;font-family:monospace;font-size:13px;background:var(--surface2)}
      .pp-word small{color:var(--text-muted);font-size:10px;margin-right:6px}
      .pp-word--active{border-color:${GREEN};background:rgba(34,197,94,.12);color:${GREEN}}
      .pp-split{display:flex;gap:24px;flex-wrap:wrap}
      .pp-label{font-size:11px;color:#627794;margin-bottom:6px;display:flex;align-items:center;gap:6px}
      .pp-badge{font-size:11px;font-weight:700;padding:1px 7px;border-radius:6px;border:1px solid}
      .pp-letters{display:inline-flex;gap:3px;font-family:monospace}
      .pp-letter{padding:3px 6px;border:1px solid;border-radius:4px;background:var(--code-bg)}
      .pp-lookup{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
      .pp-found{color:${GREEN};font-weight:700;font-size:12px}
      .pp-missing{color:${RED};font-size:12px}
      .pp-pairs{display:flex;gap:6px;flex-wrap:wrap}
      .pp-pair{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-size:12px;font-family:monospace}
      .pp-pair--new{border:2px solid ${GREEN};background:#bbf7d0}
      .pp-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
