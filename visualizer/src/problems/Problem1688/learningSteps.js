// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example here is authored for teaching; none is taken from a problem statement.
import { buildTrace } from './algorithm.js'

// Fixed team counts for the edge-case scenes. Each scene shows its own input, not the learner's.
export const edgeExamples = {
  'edge-one-team': 1,
  'edge-two-teams': 2,
  'edge-odd-bye': 5,
  'edge-power-of-two': 16,
  'edge-max-teams': 200,
}

const team = n => (n === 1 ? 'team' : 'teams')
const pair = n => (n === 1 ? 'pair' : 'pairs')
const winner = n => (n === 1 ? 'winner' : 'winners')

const EDGE_TEXT = {
  'edge-one-team': 'With one team there is nothing to play, so the loop never starts. The total stays at 0. The formula n minus 1 gives the same answer, because 1 minus 1 is 0.',
  'edge-two-teams': 'Two teams meet in a single match, and that match removes the loser. One round is enough and no bye appears. The answer is 1, which is 2 minus 1.',
  'edge-odd-bye': 'With 5 teams, round 1 plays 2 matches and one team draws a bye. Round 2 starts with 3 teams, plays 1 match and keeps a bye for the odd team. Round 3 plays the last match between 2 teams, so the total is 4, which is 5 minus 1.',
  'edge-power-of-two': 'Sixteen teams halve evenly in every round, so no team ever needs a bye. The rounds play 8, 4, 2 and then 1 matches, which add up to 15. That is 16 minus 1.',
  'edge-max-teams': 'At 200 teams the rounds play 100, 50, 25, 12, 6, 3, 2 and 1 matches, so the trace takes 8 rounds. Odd counts such as 25 and 13 keep one bye each time. The matches add up to 199, which is 200 minus 1.',
}

const PROBLEM_TEXT = {
  'input-output': 'The input is one number n, the count of teams in a knockout tournament. The output is the number of matches played until a single winner remains. Both are plain whole numbers, so there is no list to read.',
  'expected-answer': 'The answer is one count of matches. Because every match removes exactly one team, the count is always the number of teams minus one. The walkthrough below shows that count for the current input.',
}

const REQUIREMENT_TEXT = {
  'input-range': 'The input is one whole number of teams, from 1 to 200. Anything outside that range, or any fraction, is rejected before the trace starts. The walkthrough below uses the number you enter.',
  'one-loss-per-match': 'Every match has two teams, and exactly one of them loses and leaves the tournament. Starting with n teams and ending with one winner, n minus 1 teams must leave. So the number of matches is n minus 1.',
  'exact-count': 'The answer is a whole number of matches, not an estimate. Each round adds the pairs it plays, and a bye adds no match. Because the count is exact, the simulation and the formula n minus 1 must agree for every n.',
}

const INTUITION_TEXT = {
  'losses-count': 'Think of the tournament from the losers side. Each match produces exactly one loser who never plays again. Every team except the champion loses exactly once, so the matches equal n minus 1.',
  'rounds-halve': 'Each round roughly halves the field. Pairing teams gives floor(teams / 2) winners, and the same step repeats until one team is left. That takes about log2(n) rounds.',
  'bye-carries': 'When the number of teams is odd, one team waits without playing and moves on as a winner. That team still counts toward the next round, so the bye costs no team. A bye is a free advance, not a match.',
}

const ALTERNATIVE_TEXT = {
  'round-simulation': 'Simulate the rounds: count the pairs, add them to the match total, and carry the winners plus any bye into the next round. It takes O(log n) rounds with O(1) extra space. This is the method the walkthrough traces.',
  'one-team-at-a-time': 'Remove one team per iteration and add one match each time, until one team is left. It is correct, but it takes n minus 1 steps where the rounds take only about log n. It makes the one-loss rule obvious at the cost of extra work.',
  'closed-form': 'Because each match removes exactly one team, the answer is n minus 1 with no loop at all. It runs in O(1) time and O(1) space. The simulation explains why this is true, and the formula agrees with it for every n.',
}

const SELECTION_TEXT = {
  'chosen-strategy': 'The walkthrough uses the round simulation because it shows where each match comes from. Its total always equals n minus 1, so the formula is kept as the check. For n up to 200, both finish instantly.',
}

const PHASE_SCENES = ['start', 'round', 'advance', 'done']

// Implementation beats come from the trace frames of one phase. Each beat is 2 to 4 sentences.
function phaseBeat(frame, n) {
  const { teams, matches, round, pairs, bye } = frame.snapshot
  if (frame.phase === 'start') return `The tournament starts with ${n} ${team(n)} and no matches played. Every match removes exactly one team, so the answer is the number of teams that must be removed. Teams left: ${n}, matches so far: 0.`
  if (frame.phase === 'round') return `Round ${round}: ${teams} ${team(teams)} form ${pairs} ${pair(pairs)}, and each pair plays one match. Each match sends one team home, so the total rises by ${pairs} to ${matches}. ${bye ? 'One team has no opponent and waits with a bye.' : 'Every team has an opponent, so no bye is needed.'}`
  if (frame.phase === 'advance') return `The ${pairs} ${winner(pairs)}${bye ? ' and the team with the bye' : ''} move on, so the next round has ${teams} ${team(teams)}. ${teams > 1 ? 'The loop repeats because more than one team remains.' : 'The loop stops because one team is left.'}`
  return `One team is left, so the tournament is over. ${matches} ${matches === 1 ? 'match was' : 'matches were'} played, which is ${n} minus 1. The result is ${matches}.`
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (edgeExamples[id] !== undefined) {
    const edge = buildTrace(edgeExamples[id])
    return [{ title: scene.title, narration: EDGE_TEXT[id], step: undefined, run: edge }]
  }
  if (PHASE_SCENES.includes(id)) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === id)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: phaseBeat(step, run.input), step }))
    return [{ title: scene.title, narration: `This input has no ${id} step, because it has only one team, so no round is played.`, step: undefined }]
  }
  const text = PROBLEM_TEXT[id] ?? REQUIREMENT_TEXT[id] ?? INTUITION_TEXT[id] ?? ALTERNATIVE_TEXT[id] ?? SELECTION_TEXT[id]
  return [{ title: scene.title, narration: text ?? scene.title, step: undefined }]
}
