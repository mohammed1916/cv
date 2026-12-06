// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Scene ids map to the trace phases in algorithm.js. Each implementation scene shows the frames of one phase.
const PHASE_OF_SCENE = {
  'impl-sort': 'sort',
  'impl-build': 'build',
  'impl-start': 'init',
  'impl-peek': 'peek',
  'impl-advance': 'advance',
  'impl-backtrack': 'backtrack',
  'impl-done': 'done',
}

export const IMPLEMENTATION_FILTERS = Object.fromEntries(
  Object.entries(PHASE_OF_SCENE).map(([id, phase]) => [id, frame => frame.phase === phase]),
)

const IMPLEMENTATION_TEXT = {
  'impl-sort': 'Sort every ticket by origin, then by destination. Each airport then lists its destinations smallest first.',
  'impl-build': 'Each sorted ticket is filed under its origin airport. Those lists are the unused tickets the walk can take.',
  'impl-start': 'The walk starts at JFK. The route is still empty because no airport has been finished yet.',
  'impl-peek': 'Look at the airport on top of the stack. If it still has an unused ticket, the walk must continue from there.',
  'impl-advance': 'The smallest unused destination is taken, its ticket is removed from the list, and the destination is pushed.',
  'impl-backtrack': 'An airport with no unused tickets is a dead end. It is popped into the route, and the walk goes back to the airport below it.',
  'impl-done': 'The stack is empty. The route was built from the end, so reversing it gives the itinerary.',
}

// Authored inputs for the edge scenes. They are our own examples, not statement examples.
export const edgeExamples = [
  { sceneId: 'edge-single-ticket', label: 'One ticket', input: '[["JFK","AAA"]]' },
  { sceneId: 'edge-dead-end-trap', label: 'Smallest first strands the walk', input: '[["JFK","KUL"],["JFK","NRT"],["NRT","JFK"]]' },
  { sceneId: 'edge-round-trip', label: 'Return trip before a dead end', input: '[["JFK","BBB"],["BBB","JFK"],["JFK","AAA"]]' },
  { sceneId: 'edge-duplicate', label: 'Duplicate tickets', input: '[["JFK","AAA"],["JFK","AAA"],["AAA","JFK"]]' },
]

const SCENE_TEXT = {
  'input-output': 'The input is a list of one-way tickets, each a pair of airport codes. The output is one itinerary that starts at JFK and uses every ticket exactly once.',
  'expected-answer': 'When several itineraries are possible, the answer is the one whose airport sequence is alphabetically smallest. Taking the smallest destination first gets close to that, but it can strand the walk, as the next scene shows.',
  'req-every-ticket': 'Every ticket must be used once, including duplicates. A walk that ends early at an airport with tickets still left is not an answer.',
  'chosen-strategy': 'The walk takes the smallest unused ticket from the current airport. When it gets stuck, it records the airport as a dead end. Reversing the dead ends gives the itinerary in one pass over the tickets.',
  'intuition-dead-end-last': 'The first airport that gets stuck is always the end of the itinerary, or the end of a loop that has to be placed later. Recording dead ends in order and reversing them puts each loop in the right place.',
  'alt-brute-force': 'Trying every order of the tickets finds the answer, but the number of orders grows factorially. The walk avoids that by committing to a smallest choice and backing up only at dead ends.',
  'edge-single-ticket': 'With one ticket, the walk takes it and reaches a dead end at the destination. The route is then just that one trip.',
  'edge-dead-end-trap': 'Here the smallest choice from JFK is KUL, but KUL has no tickets. The walk records KUL as a dead end, backs up to JFK, and then takes NRT. The final route is the reverse of the dead ends.',
  'edge-round-trip': 'The walk first goes to AAA and gets stuck there. It backs up, takes the trip to BBB and back to JFK, and only then uses the last ticket to AAA.',
  'edge-duplicate': 'Two identical tickets from JFK are both used. The list keeps duplicates, so each copy is taken once.',
}

// The airports in the run, in alphabetical order, so every board has the same rows.
function airportsOf(run) {
  return [...new Set(run.input.tickets.flat())].sort()
}

// A row per airport showing its unused tickets. The row whose ticket was just taken is highlighted.
function Board({ frame, airports }) {
  return <div aria-label="Unused tickets by airport" style={{ display: 'grid', gap: 3, margin: '6px 0' }}>
    {airports.map(airport => {
      const dests = frame.graph[airport] ?? []
      const current = frame.edge?.from === airport
      return <div key={airport} style={{
        display: 'flex', gap: 6, alignItems: 'center', padding: '3px 6px', borderRadius: 6,
        border: '1px solid var(--border)', background: current ? 'var(--primary)' : 'var(--surface)',
        color: current ? 'var(--on-primary, #fff)' : 'var(--text)', fontFamily: 'monospace',
      }}>
        <span style={{ minWidth: 40, fontWeight: 700 }}>{airport}</span>
        <span aria-hidden="true">{'->'}</span>
        {dests.length === 0 ? <em>none left</em> : dests.map((dest, index) => <span key={index}>{dest}</span>)}
      </div>
    })}
  </div>
}

// The stack drawn bottom to top, so the top airport is on the right.
function StackChips({ stack }) {
  if (!stack?.length) return <small>stack is empty</small>
  return <div aria-label="Stack" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Stack (top on right):</span>
    {stack.map((airport, index) => <span key={index} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{airport}</span>)}
  </div>
}

// The route as it was built, from the end of the itinerary, with the reversed itinerary shown when the walk is done.
function RouteChips({ route, finished }) {
  if (!route?.length) return <small>route is empty</small>
  return <div aria-label="Route" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>{finished ? 'Route reversed:' : 'Route, built from the end:'}</span>
    {(finished ? [...route].reverse() : route).map((airport, index) => <span key={index} style={{ fontFamily: 'monospace', fontWeight: 700 }}>{airport}</span>)}
  </div>
}

// The comparison behind a decision, written out in words, so the rule the code uses is visible.
function Decision({ compare }) {
  if (!compare) return null
  return <p><small>{compare.left.label} is {compare.left.value}. {compare.right.label} is {compare.right.value}, so the test is {compare.op}. {compare.verdict}</small></p>
}

// Shows one ticket list as chips in the given order.
function TicketChips({ label, tickets }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {tickets.map(([from, to], index) => <span key={index} style={{
      fontFamily: 'monospace', padding: '3px 7px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
    }}>{from} to {to}</span>)}
  </div>
}

function Outcome({ run }) {
  return <>
    <TicketChips label="Input tickets" tickets={run.input.tickets} />
    <p>Itinerary for the current input: <output>{run.result.join(' -> ')}</output></p>
  </>
}

// Traces an authored example, so the edge scene can show the run without relying on the current input.
function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(parseInput(example.input))
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <TicketChips label="Example tickets" tickets={sample.input.tickets} />
    <p>Itinerary for this example: <output>{sample.result.join(' -> ')}</output></p>
    <ol>{sample.frames.filter(frame => frame.phase === 'backtrack' || frame.phase === 'advance').map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <StackChips stack={frame.stack} />
    </li>)}</ol>
  </section>
}

// The authored trap case for the expected-answer scene, traced so the dead end is shown on the real frames.
function TrapExample() {
  const sample = buildTrace(parseInput(edgeExamples[1].input))
  const dead = sample.frames.filter(frame => frame.phase === 'backtrack')
  return <section aria-label="Smallest-first trap">
    <TicketChips label="Trap tickets" tickets={sample.input.tickets} />
    <ol>{dead.map((frame, index) => <li key={index}><p>{frame.message}</p></li>)}</ol>
    <p>Itinerary: <output>{sample.result.join(' -> ')}</output></p>
  </section>
}

// Shows the frames of one phase, each with the board at that moment.
function PhaseFrames({ run, scene }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[scene.id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const airports = airportsOf(run)
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <Board frame={frame} airports={airports} />
    <StackChips stack={frame.stack} />
    <RouteChips route={frame.route} finished={frame.phase === 'done'} />
    <Decision compare={frame.compare} />
  </li>)}</ol>
}

// Narration for each scene. Implementation scenes add the frame text from the run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <PhaseFrames run={run} scene={scene} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TrapExample />
  </>

  if (id === 'req-every-ticket' || id === 'chosen-strategy' || id === 'intuition-dead-end-last' || id === 'alt-brute-force') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
