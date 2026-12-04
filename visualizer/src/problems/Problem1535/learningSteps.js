// Pure scene logic for the guided story. No JSX here: every beat is built from the same trace the walkthrough plays.

export const PHASE_IDS = ['start', 'stay', 'replace', 'done']

// Authored edge inputs, one per edge scene. Each is distinct from the others and from the sample in index.jsx.
export const edgeExamples = {
  'first-duel-decides': { arr: [4, 8, 2], k: 1 },
  'two-values': { arr: [6, 3], k: 2 },
  'initial-max-stays': { arr: [9, 2, 5, 7], k: 3 },
  'large-k-global-max': { arr: [3, 8, 5, 1, 7, 4], k: 10 },
  'streak-resets': { arr: [5, 2, 9, 1, 3, 4, 6, 8, 7], k: 3 },
}

const REASON = {
  start: 'The first value is champion before any duel, so its streak starts at zero.',
  stay: 'The champion is larger, so it wins the duel and its streak grows by one.',
  replace: 'The challenger is larger, so it takes the crown and the old champion loses its streak.',
  done: 'The streak has reached k, so the game ends with this champion.',
}

const TEXT = {
  'input-output': ({ arr, k }) => `The input is a list of distinct values and a win target k. The output is the value that first wins k duels in a row. This input is [${arr.join(', ')}] with k = ${k}.`,
  'expected-winner': ({ result, k }) => `The answer for this input is ${result}. It is the first champion to reach ${k} wins in a row. The walkthrough ends on that champion.`,
  'distinct-values': () => 'Every value in the line is different, so each duel has exactly one larger side. A duel can never tie. The rule champion > challenger therefore always names one winner.',
  'consecutive-wins': () => 'Only wins in a row count toward k. A single loss hands the crown to the challenger, which starts again at one win. The count never adds up wins from separate streaks.',
  'loser-to-back': () => 'The loser is not removed from the game. It goes to the back of the waiting line and returns for a later duel. Every value keeps playing until some streak finishes.',
  'streak-resets': () => 'A loss resets the streak, so the count only measures the current champion\'s run. The reset happens whenever the challenger is larger. Each reset appears as a replace step in the trace.',
  'first-duel-decides': ({ arr, k }) => `When k is 1, one win is enough, so the first duel is the whole game. The larger of the first two values takes the answer. In this input k is ${k} and the first two values are ${arr[0]} and ${arr[1]}.`,
  'initial-max-stays': ({ arr }) => `If the front value is the largest, it beats every challenger and is never replaced. Its streak then grows by one per duel until it reaches k. In this input the front value is ${arr[0]} and the largest value is ${Math.max(...arr)}.`,
  'large-k-global-max': ({ arr, k }) => `A streak of n minus 1 wins means the champion has beaten every other value, so it must be the maximum. Once the maximum holds the crown it never loses, so any larger k is eventually reached. Here the maximum is ${Math.max(...arr)} and k is ${k}.`,
  'two-values': () => 'With only two values, the answer is always the larger one, whatever k is. The smaller value can never win a duel against the larger one. The streak therefore only has to count the larger value\'s wins.',
  'one-pass-streak': () => 'The solver does not need the whole duel history. It only needs the current champion and the number of wins in a row. Each duel changes those two values and nothing else.',
  'max-never-loses': () => 'The largest value beats every challenger it meets, so once it becomes champion no duel can remove it. Before the largest value arrives, a champion may lose and reset. After it arrives, the crown is fixed and its streak only grows.',
  'bounded-end': () => 'Before the largest value reaches the front, there are at most n minus 1 duels. After it takes over, it needs at most k more duels. So the simulation always ends within a bounded number of steps.',
  'queue-simulation': () => 'Keep the waiting line as a real queue. Take the challenger from the front, play the duel, and push the loser to the back. Stop when the streak reaches k, which keeps the picture close to the story of the game.',
  'one-pass-scan': () => 'Walk the array once from left to right and keep only the champion and its streak. If a streak reaches k during the walk, that champion is the answer. If the walk ends first, the maximum is the answer because it keeps winning.',
  'max-shortcut': ({ arr, k }) => `When k is at least the array length, the answer is simply the maximum, because no smaller champion can reach that streak. This shortcut only covers large k. Here k is ${k} and the array has ${arr.length} values.`,
  'chosen-approach': () => 'The visual trace uses the queue simulation, which plays duels in the same order as the one-pass scan. The streak counter is the only state the solver keeps. Both approaches give the same answer.',
}

export function sentenceCount(text) {
  return text.split(/[.!?]+(?:\s|$)/).filter(part => part.trim()).length
}

// Returns the beats for one scene. Implementation scenes filter the trace frames by phase.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  if (PHASE_IDS.includes(id)) {
    const frames = run.frames.filter(frame => frame.phase === id)
    if (!frames.length) return [{ title: scene.title, narration: `${REASON[id]} This phase does not occur for this input.` }]
    return frames.map(step => ({ title: scene.title, narration: `${REASON[id]} ${step.message}`, step }))
  }
  const text = TEXT[id]
  return [{ title: scene.title, narration: text ? text(run.input) : scene.title }]
}
