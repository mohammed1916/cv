// Pure JS (no JSX): narration and fixed edge-case examples for the guided story of problem 1482.
// Every sentence here is original wording written for this visualizer.
import { buildTrace, parseInput } from './algorithm.js'

// One requirement scene per edge case. `answer` is the value the narration states; the test checks it against the solver.
export const EDGE_CASES = [
  { id: 'req-too-few-flowers', title: 'Too few flowers', input: { bloomDay: [4, 9, 2], m: 2, k: 2 }, answer: -1,
    narration: 'The garden has three flowers, but two bouquets of two need four. No day can satisfy that count, so the size check returns early. The answer is -1.' },
  { id: 'req-single-flower', title: 'A single flower', input: { bloomDay: [3], m: 1, k: 1 }, answer: 3,
    narration: 'With one flower there is only one choice, so the bouquet must use that flower. It is ready exactly on its own bloom day. The answer is 3.' },
  { id: 'req-minimum-day', title: 'One flower per bouquet', input: { bloomDay: [6, 2, 9], m: 1, k: 1 }, answer: 2,
    narration: 'When k is 1, every bloomed flower is a bouquet by itself. The first flower to bloom is therefore enough, and the later ones do not matter. The answer is 2.' },
  { id: 'req-single-bouquet', title: 'One bouquet of two', input: { bloomDay: [5, 1, 4], m: 1, k: 2 }, answer: 4,
    narration: 'Only one bouquet is needed, so any adjacent pair that has bloomed will do. The pair of days 1 and 4 is ready by day 4, which is earlier than the pair of 5 and 1. The answer is 4.' },
  { id: 'req-exact-fit', title: 'Every flower is used', input: { bloomDay: [7, 2, 5, 9], m: 2, k: 2 }, answer: 9,
    narration: 'Two bouquets of two use all four flowers, so the pairs are forced to be the first two and the last two. The later flower of the second pair blooms on day 9. The answer is 9.' },
  { id: 'req-gap-breaks-run', title: 'A late flower breaks a run', input: { bloomDay: [1, 5, 1, 1], m: 1, k: 3 }, answer: 5,
    narration: 'A bouquet needs three adjacent flowers, and every window of three contains the flower that blooms on day 5. Flowers on either side of it cannot be joined across it. The answer is 5.' },
  { id: 'req-no-reuse', title: 'A flower is used once', input: { bloomDay: [1, 2, 3, 4, 5], m: 2, k: 2 }, answer: 4,
    narration: 'A flower used in one bouquet cannot be counted again. On day 3 the first three flowers are ready, which allows only one pair. On day 4 the first four are ready and split into two pairs. The answer is 4.' },
  { id: 'req-latest-bloom', title: 'The last bloom is needed', input: { bloomDay: [1, 2, 3], m: 1, k: 3 }, answer: 3,
    narration: 'The only bouquet needs all three flowers, so it cannot be made until the last of them blooms. The latest bloom day is therefore the answer. The answer is 3.' },
  { id: 'req-large-days', title: 'Days up to one billion', input: { bloomDay: [1000000000, 999999999], m: 1, k: 2 }, answer: 1000000000,
    narration: 'Bloom days can reach one billion, so testing every day one by one would be far too slow. Here the only pair is ready only when its later flower blooms. The answer is 1000000000.' },
  { id: 'req-repeated-days', title: 'Repeated bloom days', input: { bloomDay: [4, 4, 4, 4], m: 2, k: 2 }, answer: 4,
    narration: 'When every flower blooms on the same day, the earliest and latest day are equal. The search range has no width, so no test is needed. The answer is 4.' },
]

const EDGE_BY_ID = new Map(EDGE_CASES.map(edge => [edge.id, edge]))
const runCache = new Map()

// The solver trace for an edge case, computed once from its fixed input.
export function edgeRun(edge) {
  if (!runCache.has(edge.id)) runCache.set(edge.id, buildTrace(parseInput(JSON.stringify(edge.input))))
  return runCache.get(edge.id)
}

const TEXT = {
  'problem-input': 'The garden is a list of bloom days, one per flower, plus two numbers: m bouquets and k flowers per bouquet. A flower can be picked only after its bloom day, and each bouquet takes adjacent flowers. The output is the earliest day on which m bouquets can be made, or -1 if that is impossible.',
  'problem-answer': 'A flower is ready on a day when its bloom day is that day or earlier, and waiting longer never takes a bloom away. Each flower can belong to at most one bouquet. If m times k is more than the number of flowers, no day can work.',
  'why-monotone': 'The reason comes first: once a day works, every later day also works, because flowers only bloom and never fade. That makes the answer a boundary between days that fail and days that succeed. A sharp boundary can be located by searching, so there is no need to test every day.',
  'why-greedy-runs': 'The reason comes first: for one fixed day, the best plan is to close the first run of k ready flowers as soon as it appears. Finishing the earliest complete bouquet leaves the most flowers for the rest of the garden. One left-to-right scan that counts closed bouquets is therefore enough to test a day.',
  'why-search-range': 'The reason comes first: the answer is always between the earliest and the latest bloom day, so the range starts non-empty. Testing the middle of the range removes about half of the candidates each time. After about log2 of the range width steps, the two ends meet on the answer.',
  'alt-every-day': 'Brute force tests every day from one up to the latest bloom day and returns the first day that works. Each test scans the garden once, so the total cost is the number of days times the number of flowers. With days up to one billion, this is far too slow, although it is the easiest version to trust.',
  'alt-sorted-days': 'This variant tests only the distinct bloom days in increasing order, because the answer must be one of them. Each test still scans every flower, so the cost is up to the number of distinct days times n, roughly n squared. It beats brute force on large day values, but it still does more tests than a search needs.',
  'alt-window-check': 'Instead of counting runs, this version checks every window of k adjacent flowers to see whether all of them have bloomed. Each test therefore costs about n times k, and the same binary search wraps around it. The result is correct, but a single run counter makes the same test linear in n.',
  'selection-choice': 'We choose binary search on the day with a linear greedy test. The search takes about log of the day range steps, and each test is one pass over the garden. That gives O(n log range) time and O(1) extra space, which is the best of the approaches compared here.',
}

// Frame phases each implementation scene draws from. The `mid` filter separates the range setup from the probes.
const IMPL = {
  'impl-read': { phases: ['start'] },
  'impl-enough': { phases: ['check'] },
  'impl-range': { phases: ['probe'], midIsNull: true },
  'impl-test': { phases: ['probe'], midIsNull: false },
  'impl-feasible': { phases: ['feasible'] },
  'impl-infeasible': { phases: ['infeasible'] },
  'impl-done': { phases: ['done'] },
}
const IMPL_NOTES = {
  'impl-read': ['Nothing is computed yet, so this frame only sets the goal.'],
  'impl-enough': ['The size check compares m times k with the number of flowers.', 'Only when that product is too large does the solver stop here.'],
  'impl-range': ['lo starts at the smallest bloom day and hi at the largest, so the answer lies inside that range.'],
  'impl-test': ['The test counts bouquets with a run counter, and its verdict decides which half keeps the answer.'],
  'impl-feasible': ['Because this day works, hi moves down to mid and the search keeps the earlier half.'],
  'impl-infeasible': ['Because this day fails, lo moves to mid plus one and the later half remains.'],
  'impl-done': ['The loop ends when lo equals hi, and that value is returned.'],
}
const IMPL_FALLBACK = {
  'impl-enough': 'This input has enough flowers, so the size check passes and the search begins.',
  'impl-range': 'This input needs no range setup beyond the normal start.',
  'impl-test': 'The search is already settled for this input, so no probe is shown.',
  'impl-feasible': 'No test in this run succeeded, so this step is not needed for this input.',
  'impl-infeasible': 'No test in this run failed, so this step is not needed for this input.',
}

function implBeats(scene, run) {
  const spec = IMPL[scene.id]
  const frames = run ? run.frames.filter(f => spec.phases.includes(f.phase) && (spec.midIsNull === undefined || (f.snapshot.mid === null) === spec.midIsNull)) : []
  const notes = IMPL_NOTES[scene.id]
  if (!frames.length) {
    const sentence = IMPL_FALLBACK[scene.id] ?? 'This step is not needed for this input.'
    return [{ title: scene.title, narration: `${sentence} ${notes[0]}`.trim() }]
  }
  return frames.map(step => ({ title: scene.title, step, narration: `${step.message} ${notes.join(' ')}`.trim() }))
}

// The beats for one scene. Edge scenes use their fixed example; implementation scenes use the current run.
export function getLearningSteps({ scene, run }) {
  if (EDGE_BY_ID.has(scene.id)) {
    const edge = EDGE_BY_ID.get(scene.id)
    return [{ title: scene.title, narration: edge.narration, edge: edge.id }]
  }
  if (IMPL[scene.id]) return implBeats(scene, run)
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

export const IMPLEMENTATION_PHASES = Object.fromEntries(Object.entries(IMPL).map(([id, spec]) => [id, spec.phases]))
export { EDGE_BY_ID }
