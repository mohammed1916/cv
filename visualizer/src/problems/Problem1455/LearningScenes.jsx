import { EDGE_CASES, edgeRun, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// One word per box. The words that start with the search word are shown in bold, and the answer is outlined.
function WordRow({ sentence, searchWord, answer }) {
  const words = sentence.split(' ')
  return <div role="img" aria-label={`Words of "${sentence}"`} style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {words.map((word, i) => {
      const hit = word.startsWith(searchWord)
      return <div key={i} style={{
        padding: '4px 8px', fontFamily: 'monospace', border: `${answer === i + 1 ? 2 : 1}px solid ${answer === i + 1 ? 'var(--text)' : 'var(--border)'}`,
      }}>
        <div>{hit ? <><strong>{word.slice(0, searchWord.length)}</strong>{word.slice(searchWord.length)}</> : word}</div>
        <small>position {i + 1}</small>
      </div>
    })}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_CASES[scene.id]
  if (edge) {
    const trace = edgeRun(scene.id)
    return <>
      <p>{edge.rule}</p>
      <WordRow sentence={edge.input.sentence} searchWord={edge.input.searchWord} answer={trace.result} />
      <p role="status">Answer: {trace.result}</p>
    </>
  }
  if (beat?.step) {
    const { step } = beat
    return <>
      <p role="status">{step.message}</p>
      <p>Phase: {step.phase}</p>
    </>
  }
  if (scene.id.startsWith('impl-')) {
    return <p role="status">{beat?.narration ?? 'This step does not run for the current input.'}</p>
  }
  if (scene.id === 'input-output' && run) {
    return <>
      <p>Sentence: "{run.input.sentence}"</p>
      <p>Search word: "{run.input.searchWord}"</p>
      <p role="status">Answer: {run.result}</p>
    </>
  }
  return <p>{beat?.narration ?? ''}</p>
}
