// Unique scene for Problem 313: the growing sequence, plus one pointer row per prime showing its candidate.
// It reads only the frame, so seeking backward needs no history.
export default function SuperUglyNumberScene({ step }) {
  const { ugly, pointers, next, primes, index, activePrime, phase } = step
  const newest = phase === 'candidate' || phase === 'advance'
  return <div className="sun-scene">
    <section aria-label="Sequence so far">
      <h4>Sequence ({ugly.length} of the terms so far)</h4>
      <div className="sun-sequence">
        {ugly.map((value, position) => <span key={position}
          className={`sun-term${position === index && newest ? ' sun-term--new' : ''}${phase === 'done' && position === index ? ' sun-term--answer' : ''}`}>
          {value}
        </span>)}
      </div>
    </section>
    <section aria-label="Prime pointers">
      <h4>Prime pointers</h4>
      <table className="sun-table">
        <thead><tr><th>prime</th><th>pointer</th><th>ugly[pointer]</th><th>next candidate</th></tr></thead>
        <tbody>{primes.map((prime, p) => {
          const matched = phase === 'advance' && activePrime === p
          const candidateIsNew = newest && next[p] === step.value
          return <tr key={prime} className={matched ? 'sun-row--moved' : candidateIsNew ? 'sun-row--tied' : undefined}>
            <td>{prime}</td><td>{pointers[p]}</td><td>{ugly[pointers[p]]}</td><td>{next[p]}</td>
          </tr>
        })}</tbody>
      </table>
      <p className="sun-key">Highlighted: a prime whose candidate equals the new term has moved its pointer.</p>
    </section>
    <style>{`
      .sun-scene{display:flex;flex-direction:column;gap:10px}
      .sun-scene h4{margin:0 0 6px;font-size:12px}
      .sun-sequence{display:flex;flex-wrap:wrap;gap:4px}
      .sun-term{padding:4px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface);font-variant-numeric:tabular-nums;font-size:13px}
      .sun-term--new{background:#fde68a;border-color:#d97706;font-weight:700;color:#0f172a;}
      .sun-term--answer{background:#bbf7d0;border-color:#16a34a;font-weight:700;color:#0f172a;}
      .sun-table{border-collapse:collapse;font-size:12px;width:100%}
      .sun-table th,.sun-table td{padding:4px 6px;border-bottom:1px solid var(--border);text-align:right}
      .sun-row--moved td{background:#dbeafe;font-weight:700;color:#0f172a;}
      .sun-row--tied td{background:#fef9c3;color:#0f172a;}
      .sun-key{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
