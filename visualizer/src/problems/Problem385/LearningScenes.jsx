// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import MiniParserScene from './MiniParserScene'
import { buildTrace, parseInput } from './algorithm'

// One scene per kind of decision in the stack parser, plus three edge inputs written for this story.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-open': frame => frame.phase === 'open',
  'impl-number': frame => frame.phase === 'number',
  'impl-add': frame => frame.phase === 'add',
  'impl-close': frame => frame.phase === 'close',
  'impl-done': frame => frame.phase === 'complete',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty stack and no pending number. Nothing has been read yet.',
  'impl-open': 'A "[" opens a new list. The list is pushed on top of the stack, so later values go into it.',
  'impl-number': 'A digit or a leading "-" is added to the pending number. The number is stored only when a "," or "]" ends it.',
  'impl-add': 'A "," or "]" ends the pending number. The number is stored in the list on top of the stack.',
  'impl-close': 'A "]" closes the list on top. It is popped and becomes a value of the list below it, or the answer when the stack is empty.',
  'impl-done': 'The text is used up. The answer is the list that was built, or the single integer when the text was just a number.',
}

const EDGE_EXAMPLES = {
  'edge-empty-list': { label: 'An empty list', input: '[]' },
  'edge-bare-integer': { label: 'A negative integer with no list', input: '-482' },
  'edge-nested-depth': { label: 'Mixed nesting with an empty list inside', input: '[[],[[]]]' },
}

const SCENE_TEXT = {
  'input-output': 'The input is a string that holds one integer or one nested list. Each list contains integers and other lists, separated by commas. The output is the value that the string describes, built from the same integers and lists.',
  'edge-empty-list': 'An empty list "[]" has no values inside. The stack opens one list and closes it right away, so the answer is an empty list and nothing is stored in it.',
  'edge-bare-integer': 'A string with no brackets is one integer. There is no list, so the stack never opens. The number stays pending until the text ends, and then it is returned directly.',
  'edge-nested-depth': 'Here a list sits inside a list. The inner lists are closed first, and each one is added to the list below it before that list is closed too.',
}

// Only the frames for one decision are shown. Each scene reads them from the same run as the walkthrough.
export function getLearningSteps({ scene, run }) {
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    if (!run) return []
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`,
      frame,
    }))
  }
  if (EDGE_EXAMPLES[scene.id]) {
    const sample = buildTrace(parseInput(EDGE_EXAMPLES[scene.id].input))
    return [{ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${EDGE_EXAMPLES[scene.id].label}: the answer is ${JSON.stringify(sample.result)}.`, frame: sample.frames.at(-1) }]
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frame = beat?.frame ?? run.frames.find(IMPLEMENTATION_FILTERS[id])
    if (!frame) return <p>{IMPLEMENTATION_TEXT[id]}</p>
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <MiniParserScene run={run} step={frame} />
      <p><small>{frame.why}</small></p>
    </>
  }

  if (EDGE_EXAMPLES[id]) {
    const example = EDGE_EXAMPLES[id]
    const sample = buildTrace(parseInput(example.input))
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p><strong>{example.label}</strong>: input <code>{example.input}</code></p>
      <MiniParserScene run={{ input: sample.input }} step={sample.frames.at(-1)} />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
