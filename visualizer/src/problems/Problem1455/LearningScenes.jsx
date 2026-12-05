import { EDGE_CASES, edgeRun, getLearningSteps } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps }

// Used only when a scene is rendered without a run. It is an authored example, not a statement example.
const FALLBACK = { sentence: 'maple oak birch pine', searchWord: 'bi' }
const IMPL_IDS = ['impl-start', 'impl-inspect', 'impl-update', 'impl-done']

// Shared box look, so every scene uses the same colours and borders.
function boxStyle(on, extra = {}) {
  return {
    padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', borderRadius: 6, boxSizing: 'border-box',
    border: '1px solid var(--border)', background: on ? 'var(--primary)' : 'var(--surface)',
    color: on ? 'var(--on-primary, #fff)' : 'var(--text)', ...extra,
  }
}

// One box per word. The prefix of a word that starts with the search word is bold, the current word is filled,
// the answer is outlined, and words after lastVisited are faded because the scan never reaches them.
function WordBoxes({ words, searchWord = '', answer = null, current = -1, lastVisited = -1, badges = null, label = 'Words of the sentence' }) {
  return <div role="img" aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }}>
    {words.map((word, i) => {
      const hit = searchWord !== '' && word.startsWith(searchWord)
      const isAnswer = answer === i + 1
      const faded = lastVisited >= 0 && i > lastVisited
      return <div key={i} data-index={i} style={boxStyle(i === current, {
        minWidth: 54, opacity: faded ? 0.4 : 1,
        border: `${isAnswer || i === current ? 2 : 1}px solid ${isAnswer ? 'var(--text)' : 'var(--border)'}`,
      })}>
        <div>{hit ? <><strong>{word.slice(0, searchWord.length)}</strong>{word.slice(searchWord.length)}</> : word}</div>
        <small>{badges?.[i] ?? (isAnswer ? 'answer' : `position ${i + 1}`)}</small>
      </div>
    })}
  </div>
}

// Every position where the search word appears as a substring. Positions at a word start are filled, and
// positions inside a word are dashed, so the boundary rule is visible on the letters.
function SubstringMap({ sentence, searchWord }) {
  const starts = []
  for (let i = 0; i + searchWord.length <= sentence.length; i++) {
    if (sentence.startsWith(searchWord, i)) starts.push(i)
  }
  const atBoundary = i => i === 0 || sentence[i - 1] === ' '
  const edgeStarts = starts.filter(atBoundary)
  const onEdge = new Set()
  const inside = new Set()
  starts.forEach(s => {
    for (let k = s; k < s + searchWord.length; k++) (atBoundary(s) ? onEdge : inside).add(k)
  })
  return <figure aria-label={`Letters of "${sentence}" with "${searchWord}" marked`} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
      {[...sentence].map((ch, k) => <span key={k} style={boxStyle(onEdge.has(k), {
        padding: '2px 4px', minWidth: 16,
        border: inside.has(k) ? '1px dashed var(--text)' : '1px solid var(--border)',
      })}>{ch === ' ' ? '_' : ch}</span>)}
    </div>
    <figcaption>
      "{searchWord}" starts at a word boundary {edgeStarts.length} time(s) (filled) and inside a word {starts.length - edgeStarts.length} time(s) (dashed).
      Only a filled match counts, so the answer is {buildTrace({ sentence, searchWord }).result}.
    </figcaption>
  </figure>
}

// Each search letter across the top, and each word's letter under it. Agreeing letters are filled.
function LetterGrid({ words, searchWord }) {
  const cols = [...searchWord]
  return <table aria-label="Letter by letter comparison" style={{ borderCollapse: 'separate', borderSpacing: 3, margin: '8px 0' }}>
    <tbody>
      <tr>
        <th scope="row" style={{ textAlign: 'left', fontFamily: 'monospace' }}>search</th>
        {cols.map((letter, j) => <td key={j} style={boxStyle(true)}>{letter}</td>)}
      </tr>
      {words.map((word, i) => <tr key={i}>
        <th scope="row" style={{ textAlign: 'left', fontFamily: 'monospace' }}>word {i + 1}</th>
        {cols.map((letter, j) => <td key={j} style={boxStyle(word[j] === letter)}>{word[j] ?? '-'}</td>)}
      </tr>)}
    </tbody>
  </table>
}

// The implementation scenes read the snapshot of their own trace frame.
function ImplVisual({ id, step }) {
  const { words, index, searchWord, answer } = step.snapshot
  if (id === 'impl-start') return <>
    <WordBoxes words={words} searchWord={searchWord} label="Split words" />
    <p>The sentence has <output>{words.length}</output> word(s), and the search word is "{searchWord}".</p>
  </>
  if (id === 'impl-inspect') {
    if (index === null) return <p>Words are not being compared yet.</p>
    const prefix = words[index].slice(0, searchWord.length)
    return <>
      <WordBoxes words={words} searchWord={searchWord} current={index} label="Word being compared" />
      <p>Compare "{prefix}" with "{searchWord}": <output>{prefix === searchWord ? 'match' : 'no match'}</output></p>
    </>
  }
  if (id === 'impl-update') return <>
    <WordBoxes words={words} searchWord={searchWord} answer={answer} current={index} label="Recorded match" />
    <p>Recorded position: <output>{answer}</output></p>
  </>
  return <>
    <WordBoxes words={words} searchWord={searchWord} answer={answer > 0 ? answer : null} label="Final words" />
    <p role="status">Return value: <output>{answer}</output></p>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const edge = EDGE_CASES[id]

  if (edge) {
    const trace = edgeRun(id)
    const words = edge.input.sentence.split(' ')
    return <>
      <p>{edge.rule}</p>
      <WordBoxes words={words} searchWord={edge.input.searchWord} answer={trace.result > 0 ? trace.result : null} label={`Words of "${edge.input.sentence}"`} />
      <p role="status">Answer: {trace.result}</p>
    </>
  }

  if (IMPL_IDS.includes(id)) {
    if (!beat?.step) return <p role="status">{beat?.narration ?? 'This step does not run for the current input.'}</p>
    return <ImplVisual id={id} step={beat.step} />
  }

  const input = run?.input ?? FALLBACK
  const trace = run ?? buildTrace(FALLBACK)
  const words = input.sentence.split(' ')
  const { searchWord } = input
  const visits = trace.frames.filter(f => f.phase === 'inspect').map(f => f.snapshot.index)
  const lastVisited = visits.length ? visits[visits.length - 1] : -1
  const answer = trace.result > 0 ? trace.result : null

  if (id === 'input-output') return <>
    <p>Sentence: "{input.sentence}". Search word: "{searchWord}".</p>
    <WordBoxes words={words} searchWord={searchWord} label="Input words" />
    <p>Output for this input: <output>{trace.result}</output></p>
  </>

  if (id === 'expected-result') return <>
    <WordBoxes words={words} searchWord={searchWord} answer={answer} label="Expected result" />
    <p role="status">Expected result: <output>{trace.result}</output>{trace.result === -1 ? ' (no word begins with the search word)' : ' (the outlined word is the first match)'}</p>
  </>

  if (id === 'word-boundary-reason') {
    const sample = EDGE_CASES['inside-word-only'].input
    return <SubstringMap sentence={sample.sentence} searchWord={sample.searchWord} />
  }

  if (id === 'scan-in-order-reason') {
    const badges = words.map((_, i) => (visits.indexOf(i) >= 0 ? `visit ${visits.indexOf(i) + 1}` : 'not visited'))
    return <>
      <WordBoxes words={words} searchWord={searchWord} answer={answer} lastVisited={lastVisited} badges={badges} label="Visit order" />
      <p>Visits happen in position order: <output>{visits.map(i => i + 1).join(' then ') || 'none'}</output>.</p>
    </>
  }

  if (id === 'first-match-reason') return <>
    <WordBoxes words={words} searchWord={searchWord} answer={answer} lastVisited={lastVisited} label="Words after the first match" />
    <p>{answer ? `Words after position ${answer} are faded, because the scan has already returned.` : 'No word matches, so every word is checked.'}</p>
  </>

  if (id === 'alt-letter-by-letter') return <>
    <LetterGrid words={words} searchWord={searchWord} />
    <p>Filled cells agree with the search word. A row whose first unfilled cell comes early fails at that letter.</p>
  </>

  if (id === 'alt-collect-then-min') {
    const matches = words.flatMap((word, i) => (word.startsWith(searchWord) ? [i + 1] : []))
    return <>
      <WordBoxes words={words} searchWord={searchWord} answer={matches.length ? matches[0] : null} label="All matching words" />
      <p>Collected positions: <output>{matches.length ? matches.join(', ') : 'none'}</output>. Smallest: <output>{matches.length ? Math.min(...matches) : -1}</output>.</p>
    </>
  }

  if (id === 'alt-regex-search') return <>
    <p>Pattern for a word start: <code>{`(^| )${searchWord}`}</code></p>
    <WordBoxes words={words} searchWord={searchWord} answer={answer} label="Regular expression matches" />
    <p>The first match of the pattern is at the same word as the answer, <output>{trace.result}</output>.</p>
  </>

  if (id === 'chosen-scan-stop') return <>
    <WordBoxes words={words} searchWord={searchWord} answer={answer} lastVisited={lastVisited} label="Chosen scan" />
    <ol aria-label="Visited words">
      {visits.map((index, k) => <li key={k}>Visit {k + 1}: word {index + 1} "{words[index]}" is {words[index].startsWith(searchWord) ? 'a hit' : 'a miss'}</li>)}
    </ol>
    <p>Words never visited: <output>{words.length - visits.length}</output></p>
  </>

  return <p>{beat?.narration ?? ''}</p>
}
