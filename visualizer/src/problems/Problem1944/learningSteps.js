// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. They are invented for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  mixed: [7, 3, 9, 1, 4],
  increasing: [2, 4, 6, 8],
  decreasing: [8, 6, 4, 2],
  single: [5],
  twoPeople: [1, 3],
}

const answerFor = heights => buildTrace({ heights }).result

// Scene id -> the example it shows, so the component and the tests read the same data.
const SCENE_EXAMPLE = {
  'visibility-rule': 'mixed',
  'blocking-rule': 'mixed',
  'edge-increasing': 'increasing',
  'edge-decreasing': 'decreasing',
  'edge-no-right': 'decreasing',
  'edge-single': 'single',
  'edge-two-people': 'twoPeople',
}

export function sceneExample(sceneId) {
  const key = SCENE_EXAMPLE[sceneId]
  if (!key) return null
  const heights = edgeExamples[key]
  return { heights, answer: answerFor(heights) }
}

const TEXT = {
  'input-output': 'The input is a queue of distinct heights, one per person, from left to right. The output has one count per person: how many people to their right that person can see.',
  'expected-answer': 'For the example queue, each count is read off the trace. Every person gets exactly one number, and the last person always gets zero.',
  'visibility-rule': 'Person i can see person j > i when every person strictly between them is shorter than both of them. The people in between are the only things that can block the view.',
  'blocking-rule': 'A taller person between two people blocks the view past it. In the example, the 9 blocks the 7 from seeing the 4, so the 7 counts only 3 and 9.',
  'edge-increasing': 'In a strictly increasing queue, each person sees the next person, who is taller and blocks everyone further right. Every count is 1 except the last, which is 0.',
  'edge-decreasing': 'In a strictly decreasing queue, each person still sees only the next person. The person after that is shorter than the next one, so the next one blocks it, and the counts are again 1, 1, 1, 0.',
  'edge-no-right': 'The rightmost person has nobody to their right, so their count is always 0. The loop never finds anyone to check for that position.',
  'edge-single': 'With one person there is nobody to see, so the only count is 0.',
  'edge-two-people': 'With two people, nothing sits between them, so the left person always sees the right person whatever the heights are. The left count is 1 and the right count is 0.',
  'edge-distinct': 'Heights are distinct, so two people never tie. Equal heights would make the visibility rule ambiguous, and the parser rejects them.',
  'idea-scan-right': 'Scan from the right, because every person only needs to know about the people already placed to their right. Each person is handled once as the scan reaches them.',
  'idea-stack': 'Keep a stack of people who could still be seen from the left. Shorter people on top can be popped, because a newer person to the left would see them first.',
  'idea-pop-count': 'When the current person arrives, every shorter person on the stack is visible, so each pop adds one. The first taller person left on the stack is also visible, and it hides everyone beyond it.',
  'alt-pairwise': 'For each person, check every person to the right and test the visibility rule directly. This is correct, but it repeats work for every pair, so it takes O(n squared) time.',
  'alt-running-max': 'For each person, walk right while keeping the tallest height seen in between. A later person is visible only if both ends are taller than that running maximum. The walk is still quadratic in the worst case.',
  'alt-next-taller': 'For each person, jump from one taller person to the next and count the people passed along the way. The jumps can revisit the same people, so the total work is harder to bound than the stack.',
  'chosen-strategy': 'The stack from the right gives each person one push and at most one pop. Every popped person is counted once, so the whole scan runs in O(n) time.',
}

const PHASE_TEXT = {
  pop: 'Pop shorter people. Each one is shorter than the current person and sits above it on the stack, so the current person can see it.',
  see: 'Count the nearest taller person. Once the shorter people are gone, the top of the stack is the first taller person to the right, so it is visible too.',
  done: 'Every person now has a count. The scan is finished, and the answer is the list of counts.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (PHASE_TEXT[scene.id]) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    return frames.map(step => {
      const lead = step.phase === 'see' && step.message.startsWith('Push')
        ? 'Push the current person, so people to its left can see it later. '
        : `${PHASE_TEXT[scene.id]} `
      return { title: scene.title, narration: `${lead}${step.message}`, step }
    })
  }
  if (sceneExample(scene.id)) {
    const { heights, answer } = sceneExample(scene.id)
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For heights ${heights.join(', ')} the counts are ${answer.join(', ')}.` }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For this input the counts are ${run.result.join(', ')}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
