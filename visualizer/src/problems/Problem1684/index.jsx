import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with allowed and words (JSON)',
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity: 'O(total length of the words) time with a set of allowed letters; each letter is checked once.',
  question: "Count the words whose letters all appear in an allowed set.",
  approaches: [
    { name: "Set membership check", intuition: "Build a set of allowed letters, then check each word's letters against it.", time: "O(total length)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"allowed":"ta","words":["tat","sea","at","tt"]}' },
    { label: 'Two letters', input: '{"allowed":"xz","words":["zzz","xzx","xy"]}' },
    { label: 'Five words', input: '{"allowed":"bcd","words":["dcb","bcdd","bcda","cb","dd","bbc"]}' },
    { label: 'One allowed letter', input: '{"allowed":"m","words":["m","mm","mma"]}' },
    { label: 'None consistent', input: '{"allowed":"k","words":["lock","kiln"]}' },
    { label: 'Every word qualifies', input: '{"allowed":"stop","words":["spot","pots","stoop"]}' },
  ],
}

const letterTile = (state) => ({
  minWidth: 32, padding: '6px 8px', textAlign: 'center', fontFamily: 'monospace', boxSizing: 'border-box', borderRadius: 6,
  border: `2px solid ${state === 'current' ? 'var(--primary)' : 'var(--border)'}`,
  background: state === 'rejected' ? 'var(--surface2)' : state === 'allowed' ? 'var(--primary)' : 'var(--surface)',
  color: state === 'allowed' ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
    const { allowed, word, wordIndex, charIndex, outcome, count } = step.snapshot
    return <>
      <div role="img" aria-label="Allowed letters" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
        <span style={{ alignSelf: 'center' }}>Allowed set:</span>
        {allowed.map(letter => <span key={letter} style={{
          padding: '4px 8px', fontFamily: 'monospace', borderRadius: 999, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)',
        }}>{letter}</span>)}
      </div>
      <table aria-label="Words" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', marginBottom: 10 }}>
        <thead><tr><th>word</th><th>status</th></tr></thead>
        <tbody>{run.input.words.map((w, i) => {
          const resolved = step.phase === 'done' || (wordIndex !== null && (i < wordIndex || (i === wordIndex && (step.phase === 'accept' || step.phase === 'reject'))))
          const status = resolved ? (isCounted(run, i) ? 'consistent' : 'not consistent')
            : i === wordIndex ? 'checking' : 'waiting'
          return <tr key={i} style={{ fontWeight: i === wordIndex ? 700 : 400 }}>
            <td>{w}</td><td>{status}</td>
          </tr>
        })}</tbody>
      </table>
      {word !== null && <div role="img" aria-label="Current word" style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
        {[...word].map((letter, i) => {
          const state = i === charIndex ? (outcome === 'rejected' ? 'rejected' : 'current') : i < charIndex ? 'allowed' : 'waiting'
          return <span key={i} style={letterTile(state)}>{letter}</span>
        })}
      </div>}
      <output aria-label="Consistent count">Consistent words so far: <strong>{count}</strong> of {run.input.words.length}</output>
    </>
  }

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ConsistentStrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p><strong>Set lookup:</strong> put the allowed letters in a set once, so each letter of each word is a constant-time check.</p>
    <p><strong>Stop early:</strong> one disallowed letter settles the word, so the rest of that word is not read.</p>
    {step.snapshot.word !== null && <p>Current word: {step.snapshot.word}</p>}
  </>} />
}

// A word is consistent when its counted frame exists in the trace.
function isCounted(run, wordIndex) {
  return run.frames.some(frame => frame.phase === 'accept' && frame.snapshot.wordIndex === wordIndex)
}
