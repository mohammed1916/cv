// Pure narration for the guided story. Every beat is built from the same run that drives the walkthrough.
import { examples } from './algorithm.js'

const inputOf = label => {
  const found = examples.find(example => example.label === label)
  if (!found) throw new Error(`missing example: ${label}`)
  return found.input
}

// Edge scenes point at authored examples from algorithm.js, so each edge input is listed once.
export const edgeExampleInputs = {
  'edge-internal-order': inputOf('Reversed internal order'),
  'edge-missing-value': inputOf('Missing start'),
  'edge-single-piece': inputOf('Single whole piece'),
  'edge-single-element': inputOf('Single value'),
}

const fmt = values => `[${values.join(', ')}]`
const framesOf = (run, phase) => run.frames.filter(frame => frame.phase === phase)

const STATIC = {
  'problem-input-output': 'arr is the target array and pieces are the parts you may join in some order. Every piece stays whole, and the answer is true only if the joined pieces reproduce arr exactly.',
  'req-distinct-values': 'Every value in arr is different, and every piece starts with a different value. So the value at the current position names exactly one piece, and there is never a choice between two candidates.',
  'req-whole-pieces': 'A piece must appear as one unbroken run inside arr, with its values in their stored order. It cannot be split across other values, and it cannot be reversed to fit.',
  'req-every-piece-once': 'Every piece must be placed, and each placed exactly once. The piece lengths add up to the length of arr, so covering every position of arr means every piece has been used.',
  'req-start-matches': 'At each position the walk asks whether some piece starts with the value there. If none does, the arrangement is impossible and the answer is false right away.',
  'edge-internal-order': 'Pieces may be reordered, but their own values may not be rearranged. A piece such as [11, 20] can only match arr where 11 comes before 20, so a reversed reading never counts.',
  'edge-missing-value': 'If the value at some position of arr starts no piece, nothing can cover that position. The walk stops there and reports false, even when other pieces match elsewhere.',
  'edge-single-piece': 'When one piece is the whole of arr, the walk makes a single match that covers every position. The answer is true only if that piece equals arr in order.',
  'edge-single-element': 'An arr with one value needs exactly one piece holding that value. The walk performs one lookup and one comparison, then finishes.',
  'intuition-first-value': 'Look at the value at the current position. Because each piece starts with a unique value, that value identifies the only piece that could go here, so no search is needed.',
  'intuition-walk': 'Walk arr from left to right. Each matched piece moves the position forward by its length, so the walk jumps from piece to piece and reaches the end in one pass if every piece fits.',
  'intuition-distinct': 'Distinct values are what make one lookup enough. If two pieces could start with the same value, the walk would have to try both, and the search would branch.',
  'alt-permutations': 'Try every order of the pieces, join each order, and compare it with arr. With k pieces there are k! orders, so this is correct but grows far too quickly for longer inputs.',
  'alt-scan-each-piece': 'For each piece, search arr for the position where it starts, then check the rest of the piece. Each piece triggers a fresh scan of arr, so the total work is roughly the number of pieces times the length of arr.',
  'alt-position-sort': 'Record where each value sits in arr, sort the pieces by the position of their first value, then check that the pieces sit in consecutive runs. It works, but it adds a sort and extra overlap checks.',
  'selection-index-by-first': 'Index the pieces by their first value, then walk arr once. Each lookup is constant time, the matched piece is compared once, and the walk jumps past it, so each value of arr is read a single time.',
}

function staticBeat(scene, run) {
  const narration = STATIC[scene.id]
  if (scene.id === 'problem-expected-result') {
    return [{ title: scene.title, narration: `The answer for this input is ${run.result}. It is true only when some order of the pieces, joined end to end, equals ${fmt(run.input.arr)}.` }]
  }
  return narration ? [{ title: scene.title, narration }] : []
}

// Implementation beats filter the trace frames by phase. A scene with no matching frame gets a plain fallback beat.
function implementationBeats(scene, run) {
  const { arr, pieces } = run.input
  const frames = framesOf(run, scene.id)
  const fallback = [{ title: scene.title, narration: 'This input never reaches this part of the trace, so the step is not needed here.' }]
  if (!frames.length) return fallback
  if (scene.id === 'index') {
    return frames.map(frame => ({ title: scene.title, step: frame, narration: `${frame.message} Each piece is stored under its first value, so a lookup by an arr value returns at most one piece. Because the first values are distinct, no two pieces compete for the same position.` }))
  }
  if (scene.id === 'match') {
    return frames.map(frame => {
      const { i, piece } = frame
      return { title: scene.title, step: frame, narration: `Position ${i} holds ${arr[i]}, the first value of piece ${fmt(piece)}. The next ${piece.length} values of arr must equal the piece in order, and they do. The position advances by ${piece.length}, so the next lookup starts right after this piece.` }
    })
  }
  if (scene.id === 'fail') {
    return frames.map(frame => {
      const value = arr[frame.i]
      const starter = pieces.find(piece => piece[0] === value)
      const why = starter
        ? `The piece ${fmt(starter)} starts with ${value}, but its later values do not line up with arr from position ${frame.i}.`
        : `No piece starts with ${value}, so nothing can cover this position.`
      return { title: scene.title, step: frame, narration: `At position ${frame.i} the walk fails. ${why} The answer is false, and the walk stops here.` }
    })
  }
  return frames.map(frame => ({ title: scene.title, step: frame, narration: frame.result
    ? `Every position of arr is covered by a whole piece, so the answer is true. Each piece was placed once, in the order the walk found.`
    : `The walk stopped before the end of arr, so the answer is false. ${frame.message}` }))
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (['index', 'match', 'fail', 'done'].includes(scene.id)) return implementationBeats(scene, run)
  return staticBeat(scene, run)
}
