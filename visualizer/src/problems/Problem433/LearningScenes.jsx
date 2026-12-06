// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Own sample inputs, written for this site. They are not statement examples.
const SAMPLE_TWO_STEPS = { start: 'GGGCCCAA', end: 'GGGCCCTT', bank: ['GGGCCCAT', 'GGGCCCTT'] }
const SAMPLE_UNREACHABLE = { start: 'TTTTTTTT', end: 'GGGGGGGG', bank: ['TTTTTTTA'] }

const SCENE_TEXT = {
  'input-output': 'The input is a start gene, an end gene, and a bank of genes. Every gene is exactly 8 letters from A, C, G and T. The output is the fewest one-letter changes that turn the start into the end, where every gene on the way must be in the bank. If no such path exists, the output is -1.',
  'req-one-letter': 'A mutation changes exactly one position of a gene to a different letter. Two genes are one mutation apart only when they differ in exactly one position. The changed position is highlighted in the strips below.',
  'req-bank-only': 'A candidate gene counts only if it appears in the bank. A gene that is not in the bank is skipped, even if it is one letter away. A gene already visited is skipped too, so the search cannot loop.',
  'expected-answer': 'The answer is the number of mutations on the shortest chain from start to end. The search tries genes in order of how many mutations they need, so the first time the end gene appears gives the fewest steps.',
  'impl-start': 'Start by queuing the start gene with 0 mutations, and put the bank into a set so each lookup is quick. The start gene is marked visited.',
  'impl-dequeue': 'Take the oldest gene from the front of the queue. Because the queue is first in, first out, genes with fewer mutations are always processed first.',
  'impl-try': 'For the current gene, try every position and every letter other than the one already there. Each result is a possible next gene, and only bank genes that are not visited are worth keeping.',
  'impl-enqueue': 'A new bank gene is marked visited and queued one mutation further than its parent. Marking it now stops the same gene from being queued again through another route.',
  'impl-done': 'The search ends in one of two ways. Either the end gene was produced and its step count is the answer, or the queue emptied and the answer is -1.',
  'edge-two-steps': 'In this sample, the first change moves the start to a bank gene, and the second change reaches the end. The answer is 2, and the path is the only chain the bank allows.',
  'edge-unreachable': 'In this sample, the only bank gene is one letter from the start, but nothing in the bank reaches the end. The queue empties, so the answer is -1. This checks that the search stops instead of looping.',
  'edge-same-gene': 'If the start and end are the same gene, no mutation is needed. The code returns 0 before it builds the queue.',
  'chosen-strategy': 'The search uses a queue and a visited set. It makes one pass over the reachable bank genes, each gene is queued once, and the first arrival at the end gene gives the answer. The cost depends on the bank size times 24 one-letter changes.',
}

const FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-dequeue': frame => frame.phase === 'dequeue',
  'impl-try': frame => frame.phase === 'mutate',
  'impl-enqueue': frame => frame.phase === 'enqueue',
  'impl-done': frame => frame.phase === 'found' || frame.phase === 'fail',
}

const SAMPLE_FOR = {
  'edge-two-steps': SAMPLE_TWO_STEPS,
  'edge-unreachable': SAMPLE_UNREACHABLE,
  'edge-same-gene': { start: 'ACGTACGT', end: 'ACGTACGT', bank: [] },
}

const STRIP = { display: 'inline-flex', gap: 2, padding: 4, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)' }
const BASE = { fontFamily: 'monospace', padding: '1px 5px', borderRadius: 3 }

function GeneStrip({ gene, changedIndex = -1, label }) {
  return <span aria-label={label} style={STRIP}>
    {[...gene].map((letter, index) => <b key={index} style={{ ...BASE, background: index === changedIndex ? 'var(--primary)' : 'var(--surface2)', color: index === changedIndex ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{letter}</b>)}
  </span>
}

function Row({ name, children }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', margin: '6px 0' }}>
    <span style={{ minWidth: 80, color: 'var(--text-muted)' }}>{name}</span>{children}
  </div>
}

// Replays the run up to the chosen frame, so the bank status and queue match that moment.
function frameFor(run, test, fallback) {
  const own = run?.frames?.find(test)
  if (own) return { input: run.input, frame: own }
  const sample = buildTrace(parseInput(`${fallback.start} ${fallback.end} ${fallback.bank.join(' ')}`.trim()))
  return { input: sample.input, frame: sample.frames.find(test) ?? sample.frames[0] }
}

function BankStatus({ input, frame }) {
  const queued = new Set(frame.queue.map(entry => entry.gene))
  const visited = new Set(frame.visited)
  const statusOf = gene => (queued.has(gene) ? 'queued' : visited.has(gene) ? 'visited' : 'unseen')
  const genes = [...new Set(input.bank)]
  if (!genes.length) return <em>The bank is empty.</em>
  return <div aria-label="Bank status" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    {genes.map(gene => <span key={gene} style={{ ...BASE, border: '1px solid var(--border)', fontSize: 12 }}>{gene}: {statusOf(gene)}</span>)}
  </div>
}

function QueueView({ frame }) {
  if (!frame.queue.length) return <em>The queue is empty.</em>
  return <div aria-label="Queue" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    {frame.queue.map((entry, index) => <span key={`${entry.gene}-${index}`} style={{ ...BASE, fontSize: 12, border: '1px solid var(--primary)' }}>{entry.gene}, {entry.steps}</span>)}
  </div>
}

// Draws the frame's state: the current gene, the candidate with its changed position, the bank, and the queue.
function SearchState({ input, frame }) {
  return <>
    <Row name="start"><GeneStrip gene={input.start} label="Start gene" /></Row>
    <Row name="end"><GeneStrip gene={input.end} label="End gene" /></Row>
    {frame.current
      ? <Row name="current"><GeneStrip gene={frame.current} changedIndex={frame.candidate?.index ?? -1} label="Current gene" /></Row>
      : <Row name="current"><em>not expanded yet</em></Row>}
    {frame.candidate && <Row name="candidate">
      <GeneStrip gene={frame.candidate.gene} changedIndex={frame.candidate.index} label="Candidate gene" />
      <output>{frame.candidate.outcome ?? 'checking'}</output>
    </Row>}
    <p><strong>Bank</strong></p>
    <BankStatus input={input} frame={frame} />
    <p><strong>Queue (gene, mutations)</strong></p>
    <QueueView frame={frame} />
    {frame.result !== undefined && <p>Answer: <output>{frame.result}</output></p>}
  </>
}

function ImplementationScene({ id, run, step }) {
  const test = FILTERS[id]
  if (step?.frame) return <>
    <p>{step.frame.message}</p>
    <SearchState input={run?.input ?? step.input ?? SAMPLE_TWO_STEPS} frame={step.frame} />
  </>
  const frames = (run?.frames ?? []).filter(test)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <SearchState input={run.input} frame={frame} />
  </li>)}</ol>
}

function SampleScene({ id }) {
  const sample = SAMPLE_FOR[id]
  const trace = buildTrace(parseInput(`${sample.start} ${sample.end} ${sample.bank.join(' ')}`.trim()))
  const finalFrame = trace.frames[trace.frames.length - 1]
  return <>
    <p>{SCENE_TEXT[id]}</p>
    <SearchState input={trace.input} frame={finalFrame} />
    <p>Result for this sample: <output>{trace.result}</output></p>
  </>
}

export default function LearningScenes({ scene, run, step }) {
  const id = scene.id

  if (FILTERS[id]) return <ImplementationScene id={id} run={run} step={step} />

  if (id.startsWith('edge-')) return <SampleScene id={id} />

  if (id === 'req-one-letter' || id === 'req-bank-only') {
    const { input, frame } = frameFor(run, f => f.phase === 'mutate' && f.candidate, SAMPLE_TWO_STEPS)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <SearchState input={input} frame={frame} />
    </>
  }

  if (id === 'input-output' || id === 'expected-answer' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <p>Result for the current input: <output>{run.result}</output></p>}
  </>

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
