// Scenes for the guided story. Pictures come from the same trace frames the walkthrough uses, or from small authored inputs.
import { edgeExamples, edgeAnswers, edgeRun, getLearningSteps as stepsFor } from './learningSteps'

export const getLearningSteps = stepsFor

const FACTOR_FILL = '#bbf7d0'
const GRID_LIMIT = 60

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

// Every divisor of n in ascending order. Used only for authored inputs, to draw the reference pictures.
const divisorsOf = n => Array.from({ length: n }, (_, i) => i + 1).filter(d => n % d === 0)

// The candidates 1 to n. Small n is drawn as a row of cells; large n is drawn as a number line.
// Green marks factors found, the thick border marks the candidate under test, the primary fill marks the answer,
// and candidates past stopAt are dimmed because the scan never visits them.
function FactorTrack({ n, factors = [], candidate = null, answer = null, stopAt = null, showRanks = false }) {
  const ranks = new Map(factors.map((f, index) => [f, index + 1]))
  const cutoff = stopAt ?? n
  const hasAnswer = answer !== null && answer > 0
  if (n > GRID_LIMIT) {
    const at = value => `${(value / n) * 100}%`
    return <figure aria-label={`Candidates 1 to ${n}`} style={{ margin: '8px 0' }}>
      <div style={{ position: 'relative', height: 34, border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)' }}>
        {cutoff < n && <span aria-hidden="true" style={{ position: 'absolute', left: at(cutoff), right: 0, top: 0, bottom: 0, opacity: 0.45, background: 'repeating-linear-gradient(45deg, var(--border) 0 4px, transparent 4px 8px)' }} />}
        {factors.map(f => <span key={f} data-factor={f} title={`${f}`} style={{
          position: 'absolute', left: at(f), top: 5, transform: 'translateX(-50%)', width: 8, height: 24, borderRadius: 3,
          background: f === answer ? 'var(--primary)' : FACTOR_FILL,
        }} />)}
        {candidate !== null && <span aria-label={`Candidate ${candidate}`} style={{
          position: 'absolute', left: at(candidate), top: -18, transform: 'translateX(-50%)', fontFamily: 'monospace', fontSize: 12, color: 'var(--text)',
        }}>{candidate} ^</span>}
      </div>
      <figcaption>
        1 on the left, {n} on the right.{' '}
        {factors.length ? 'Green marks each factor found.' : 'No factor found yet.'}
        {hasAnswer ? ` The answer ${answer} is highlighted.` : ''}
        {stopAt !== null && stopAt < n ? ' The hatched part is never tested, because the scan stopped earlier.' : ''}
      </figcaption>
    </figure>
  }
  return <figure aria-label={`Candidates 1 to ${n}`} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
      {Array.from({ length: n }, (_, i) => i + 1).map(d => {
        const isFactor = ranks.has(d)
        const isAnswer = hasAnswer && d === answer
        const isCandidate = d === candidate
        const past = d > cutoff
        return <div key={d} data-candidate={d} style={{
          width: 34, textAlign: 'center', fontFamily: 'monospace', boxSizing: 'border-box', borderRadius: 6, padding: '3px 0',
          border: `${isCandidate ? 2 : 1}px solid ${isCandidate ? 'var(--text)' : 'var(--border)'}`,
          background: isAnswer ? 'var(--primary)' : isFactor ? FACTOR_FILL : 'var(--surface)',
          color: isAnswer ? 'var(--on-primary, #fff)' : 'var(--text)',
          opacity: past ? 0.4 : 1,
        }}>
          <div>{d}</div>
          {isFactor && showRanks && <small>#{ranks.get(d)}</small>}
        </div>
      })}
    </div>
    <figcaption>
      {factors.length ? `Factors found: ${factors.join(', ')}.` : 'No factor found yet.'}
      {hasAnswer ? ` The answer is ${answer}.` : ''}
      {stopAt !== null && stopAt < n ? ' Candidates after the stop are dimmed, because the scan never reaches them.' : ''}
    </figcaption>
  </figure>
}

// Shows the fixed input of an edge scene, its candidates with the factors its trace found, and the answer.
function EdgeExample({ sceneId }) {
  const trace = edgeRun(sceneId)
  const { n, k } = edgeExamples[sceneId]
  const answer = edgeAnswers[sceneId]
  const last = trace.frames.at(-1)
  const factors = last.snapshot.factors
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>n = {n}, k = {k}</p>
    <FactorTrack n={n} factors={factors} answer={answer} stopAt={answer > 0 ? answer : null} />
    <output aria-label="Answer">Answer: {answer}</output>
  </div>
}

function Formula({ rows }) {
  return <table className="guided-table">
    <thead><tr><th>Approach</th><th>Time</th><th>Extra space</th></tr></thead>
    <tbody>{rows.map(([name, time, space]) => <tr key={name}><td>{name}</td><td>{time}</td><td>{space}</td></tr>)}</tbody>
  </table>
}

// One beat per trace frame of an implementation phase: the candidate, its remainder, the count and the factors so far.
function StepState({ beat, run }) {
  const step = beat?.step
  if (!step) return <p>No trace step for this input.</p>
  const { candidate, count, factors } = step.snapshot
  const { n, k } = run.input
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>Candidate: {candidate ?? 'none yet'}. Count so far: {count} of {k}.</p>
    {candidate !== null && <p>{candidate} leaves remainder {step.remainder} when dividing {n}.</p>}
    <FactorTrack n={n} factors={factors} candidate={candidate} />
  </div>
}

// The problem scene draws the run's own input and the factors its final frame reached.
function RunInput({ run }) {
  const { n } = run.input
  const last = run.frames.at(-1)
  const factors = last?.snapshot?.factors ?? []
  const answer = run.result
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>Input: {n} and {run.input.k}. Output: {answer}.</p>
    <FactorTrack n={n} factors={factors} answer={answer} stopAt={answer > 0 ? answer : null} />
  </div>
}

// Divisors of an authored input in rank order, so the rank of each factor is visible.
function RankedDivisors() {
  return <FactorTrack n={12} factors={divisorsOf(12)} showRanks />
}

// Divisibility of each candidate by 12, using the remainder n % d that the scan tests.
function RemainderTable() {
  return <table className="guided-table">
    <thead><tr><th>Candidate d</th><th>12 % d</th><th>Divides 12?</th></tr></thead>
    <tbody>{Array.from({ length: 12 }, (_, i) => i + 1).map(d => <tr key={d}>
      <td>{d}</td><td>{12 % d}</td><td>{12 % d === 0 ? 'yes' : 'no'}</td>
    </tr>)}</tbody>
  </table>
}

// Authored input 36: the divisors a brute force would collect, in the order a downward scan would find them.
function CollectedLists() {
  const collected = divisorsOf(36).slice().reverse()
  const sorted = collected.slice().sort((a, b) => a - b)
  return <div style={{ display: 'grid', gap: 6 }}>
    <div className="guided-learning__pieces" aria-label="Collected before sorting">
      <span>Collected (n = 36):</span>{collected.map(d => <Chip key={`c${d}`} label={`${d}`} />)}
    </div>
    <div className="guided-learning__pieces" aria-label="Sorted">
      <span>After sort:</span>{sorted.map(d => <Chip key={`s${d}`} label={`${d}`} tone={d === sorted[3] ? 'answer' : undefined} />)}
    </div>
    <small>The highlighted chip is position 4 (k = 4), read after the sort.</small>
  </div>
}

// Authored input 36: each small divisor pairs with its partner, and the pair at the square root is the middle row.
function PairTable() {
  const n = 36
  const rows = Array.from({ length: Math.floor(Math.sqrt(n)) }, (_, i) => i + 1).filter(d => n % d === 0)
  return <table className="guided-table">
    <thead><tr><th>Small d</th><th>Partner n / d</th><th>Note</th></tr></thead>
    <tbody>{rows.map(d => <tr key={d}>
      <td>{d}</td><td>{n / d}</td><td>{d * d === n ? 'square root, counted once' : ''}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (edgeExamples[id]) return <EdgeExample sceneId={id} />
  if (id.startsWith('impl-')) return <StepState beat={beat} run={run} />
  if (id === 'problem-input') return <RunInput run={run} />
  if (id === 'problem-goal') return <RankedDivisors />
  if (id === 'why-ascending') return <RankedDivisors />
  if (id === 'why-divisibility') return <RemainderTable />
  if (id === 'why-stop-early') return <FactorTrack n={30} factors={[1, 2, 3]} answer={3} stopAt={3} showRanks />
  if (id === 'alt-brute-force') return <>
    <Formula rows={[['Collect every divisor', 'O(n)', 'O(d)']]} />
    <div className="guided-learning__pieces" aria-label="Divisors of 36 collected">
      <span>Divisors of 36 collected:</span>{divisorsOf(36).map(d => <Chip key={d} label={`${d}`} />)}
    </div>
  </>
  if (id === 'alt-collect-sort') return <>
    <Formula rows={[['Collect and sort', 'O(n + d log d)', 'O(d)']]} />
    <CollectedLists />
  </>
  if (id === 'alt-paired-sqrt') return <>
    <Formula rows={[['Pair up to sqrt n', 'O(sqrt n)', 'O(d)']]} />
    <PairTable />
  </>
  if (id === 'chosen-scan') return <>
    <Formula rows={[
      ['Collect every divisor', 'O(n)', 'O(d)'],
      ['Collect and sort', 'O(n + d log d)', 'O(d)'],
      ['Pair up to sqrt n', 'O(sqrt n)', 'O(d)'],
      ['Ascending scan with early stop (chosen)', 'O(n)', 'O(1)'],
    ]} />
    <FactorTrack n={36} factors={[1, 2, 3, 4]} answer={4} stopAt={4} showRanks />
  </>
  return null
}
