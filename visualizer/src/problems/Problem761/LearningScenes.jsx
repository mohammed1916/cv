// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// or from a small authored input traced by the real algorithm.
import { buildTrace } from './algorithm.js'

// Scene ids and narration, written for this visualizer. Each implementation scene follows one operation of the code.
export const SCENE_TEXT = {
  'input-output': 'The input is a balanced string of 1s and 0s whose running balance (1 adds one, 0 subtracts one) never drops below zero. The output is the largest string, in dictionary order, reachable by swapping neighbouring balanced blocks.',
  'req-special-rule': 'A block counts only if it is balanced on its own and its running balance stays at or above zero. Two such blocks that sit side by side may trade places, as many times as you like.',
  'intuition-primitive-split': 'Scanning the balance from left to right, every return to zero closes a block that cannot be cut any smaller. These smallest blocks are the pieces that can be rearranged at this level.',
  'intuition-sort-pieces': 'Each smallest block is a 1, a balanced interior, and a 0. Improve the interior first, then put the blocks in descending order: a larger block placed earlier always gives a larger string.',
  'impl-start': 'The run begins with the whole input string and no calls on the stack yet.',
  'impl-call': 'A call opens for one substring. It starts with balance zero and an empty list of pieces.',
  'impl-scan': 'Each character moves the balance: up one for a 1, down one for a 0. The highlighted run is the block being built.',
  'impl-split': 'The balance is back at zero, so a smallest block ends here. Its interior is handed to a deeper call before the block is kept.',
  'impl-collect': 'The deeper call returned its best interior. Wrapping it with a leading 1 and a trailing 0 gives the improved block, which joins this level\'s list.',
  'impl-sort': 'The scan reached the end of this substring. The blocks are sorted so the largest comes first.',
  'impl-return': 'The sorted blocks are joined and handed back to the caller, which uses the result as an interior.',
  'impl-done': 'The top-level call has returned. Its joined blocks form the largest special string.',
  'edge-single-pair': 'The shortest possible input is one 1 followed by one 0. It is a single block with an empty interior, so nothing can move.',
  'edge-fully-nested': 'When all the 1s come before all the 0s, the whole string is one block nested inside itself. There is never a second block to swap with, so the answer equals the input.',
  'edge-reorder-needed': 'Here a short block comes first and a deeper block follows. Sorting moves the deeper block to the front, which makes the string larger.',
  'chosen-strategy': 'Split at balance zero, recurse into each interior, sort descending, and join. Each level scans its substring once and sorts its pieces, giving O(n²) time in the worst case and O(n) recursion depth.',
}

// Authored inputs for the edge scenes. These are original examples, each a valid special string.
const EDGE_INPUTS = {
  'edge-single-pair': '10',
  'edge-fully-nested': '111000',
  'edge-reorder-needed': '10110100',
}

const RULE_EXAMPLE = '1010110100'

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-call': frame => frame.phase === 'call',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-split': frame => frame.phase === 'split',
  'impl-collect': frame => frame.phase === 'collect',
  'impl-sort': frame => frame.phase === 'sort',
  'impl-return': frame => frame.phase === 'return',
  'impl-done': frame => frame.phase === 'done',
}

const CELL = {
  base: { minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '3px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface2)', color: 'var(--text)' },
  piece: { background: 'var(--surface)', color: 'var(--text)', borderStyle: 'dashed', borderColor: 'var(--primary)' },
  focus: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, borderColor: 'var(--primary)' },
}

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// Running balance after each character of a string.
function balances(str) {
  let c = 0
  return [...str].map(ch => (c += ch === '1' ? 1 : -1))
}

// Splits a string at each return to zero, giving its smallest balanced blocks.
function primitivePieces(str) {
  const pieces = []
  let c = 0, start = 0
  for (let i = 0; i < str.length; i++) {
    c += str[i] === '1' ? 1 : -1
    if (c === 0) { pieces.push(str.slice(start, i + 1)); start = i + 1 }
  }
  return pieces
}

// The characters of one substring with absolute indices, the running balance, and highlights.
function CharStrip({ str, offset = 0, active = -1, start = 0, showBalance = true, label = 'Current substring' }) {
  if (!str) return <p><em>(empty substring)</em></p>
  const bal = balances(str)
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {[...str].map((ch, i) => {
      const role = i === active ? 'focus' : active >= 0 && i >= start && i < active ? 'piece' : 'plain'
      return <span key={i} style={{ ...CELL.base, ...CELL[role] }}>
        <small style={{ fontSize: '0.7em' }}>{offset + i}</small>
        <strong>{ch}</strong>
        {showBalance && <small style={{ fontSize: '0.7em' }}>{bal[i]}</small>}
      </span>
    })}
  </div>
}

function ChipRow({ label, items, empty }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', alignItems: 'center' }}>
    <small>{label}:</small>
    {items.length ? items.map((item, i) => <span key={i} style={chip}>{item || '(empty)'}</span>) : <em>{empty}</em>}
  </div>
}

// State after one trace frame: the substring of the current call, its stack, and its piece list.
function FrameState({ frame }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{frame.message}</strong></p>
    <CharStrip str={frame.cur} offset={frame.offset} active={frame.i} start={frame.start} showBalance={frame.phase !== 'done'} />
    {frame.compare && <output aria-label="Balance check">{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label.toLowerCase()} {frame.compare.right.value}: {frame.compare.verdict}</output>}
    <ChipRow label="Call stack" items={frame.stack} empty="no calls open" />
    <ChipRow label="Pieces at this level" items={frame.pieces} empty="none yet" />
  </div>
}

function PieceSplit({ str }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <CharStrip str={str} label="String with running balance" />
    <ChipRow label="Smallest blocks" items={primitivePieces(str)} empty="none" />
  </div>
}

function EdgeExample({ input }) {
  const sample = buildTrace(input)
  return <section aria-label="Edge example" style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>Authored input <strong>{input}</strong>.</p>
    <PieceSplit str={input} />
    <p>Result: <output>{sample.result}</output></p>
  </section>
}

function Outcome({ run }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <CharStrip str={run.input} label="Input" />
    <p>Result for the current input: <output>{run.result}</output></p>
  </div>
}

// One beat per matching frame for implementation scenes, one beat for every other scene.
export function getLearningSteps({ scene, run }) {
  if (!run || !scene) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${frame.message} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const frame = scene.id === 'input-output' ? run.frames[0]
    : scene.id === 'chosen-strategy' ? run.frames[run.frames.length - 1]
    : scene.id === 'intuition-primitive-split' ? run.frames.find(f => f.phase === 'split')
    : scene.id === 'intuition-sort-pieces' ? run.frames.find(f => f.phase === 'sort' && f.stack.length === 1)
    : undefined
  return [{ title: scene.title, narration: text, frame }]
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene?.id
  if (!run) return <p>{SCENE_TEXT[id] ?? ''}</p>

  if (IMPLEMENTATION_FILTERS[id]) {
    const frame = beat?.frame ?? run.frames.find(IMPLEMENTATION_FILTERS[id])
    if (!frame) return <p>This step does not run for the current input.</p>
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <FrameState frame={frame} />
    </>
  }

  if (id in EDGE_INPUTS) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample input={EDGE_INPUTS[id]} />
  </>

  if (id === 'input-output' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-special-rule') {
    const pieces = primitivePieces(RULE_EXAMPLE)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <PieceSplit str={RULE_EXAMPLE} />
      <p>Swapping the last two blocks gives <output>{[pieces[0], pieces[2], pieces[1]].join('')}</output>, which is still special.</p>
    </>
  }

  if (id === 'intuition-primitive-split') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PieceSplit str={run.input} />
  </>

  if (id === 'intuition-sort-pieces') {
    const top = run.frames.find(f => f.phase === 'sort' && f.stack.length === 1)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <ChipRow label="Blocks before improving" items={primitivePieces(run.input)} empty="none" />
      {top && <ChipRow label="Improved blocks, sorted" items={top.pieces} empty="none" />}
      <p>Joined: <output>{run.result}</output></p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}

export const SCENE_IDS = [
  'input-output', 'req-special-rule', 'intuition-primitive-split', 'intuition-sort-pieces',
  'impl-start', 'impl-call', 'impl-scan', 'impl-split', 'impl-collect', 'impl-sort', 'impl-return', 'impl-done',
  'edge-single-pair', 'edge-fully-nested', 'edge-reorder-needed', 'chosen-strategy',
]
