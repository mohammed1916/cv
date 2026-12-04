// Pure narration for the guided story. Every beat is drawn from the same trace frames the walkthrough uses.

// Authored inputs that exercise each edge scene. Each one is distinct from the examples in algorithm.js.
export const edgeExampleInputs = {
  'edge-parent-at-root': '["../","m/"]',
  'edge-only-descend': '["p1/","p2/","p3/"]',
  'edge-return-to-root': '["r/","s/","../","../"]',
  'edge-only-stay': '["./"]',
}

const MOVE_REASON = {
  up: '"../" steps back to the parent folder, so one level is removed from the depth.',
  stay: '"./" names the folder you are already in, so nothing moves.',
  down: 'A child folder name enters one level deeper, so the depth grows by one.',
}

// Scenes without their own frames, used when no run is supplied and when a scene has no matching frame.
const STATIC = {
  'input-output': 'The input is a list of log entries. Each entry is a child folder name, "./" for the current folder, or "../" for the parent. The output is the depth after the last entry.',
  'answer-meaning': 'The answer is one integer, not a path. Only the number of levels below the main folder matters, not the folder names.',
  'req-start-main': 'Every walk begins in the main folder, which has depth 0. The first entry is applied to that starting point.',
  'req-enter-child': 'A child folder name adds one level to the depth. Each such entry is one step deeper into the folder tree.',
  'req-stay-here': '"./" leaves the depth unchanged. It is a reminder of the current folder, not a move.',
  'req-go-up': '"../" removes one level when the depth is above zero. It is the only entry that can reduce the depth.',
  'req-answer-depth': 'When every entry has been applied, the depth is the answer. It counts the steps back to the main folder.',
  'edge-parent-at-root': '"../" from the main folder has no parent, so the depth stays at 0. The depth is clamped and never becomes negative.',
  'edge-only-descend': 'If no entry goes up, every child entry adds one level. The depth then equals the number of entries.',
  'edge-return-to-root': 'Some walks go down and then come back exactly to the main folder. That walk ends with depth 0.',
  'edge-only-stay': 'If every entry is "./", nothing ever moves. The depth stays at 0 from start to finish.',
  'intuition-depth-counter': 'You do not need the folder names to answer the question. Keep one number, the depth, and change it once per entry.',
  'intuition-clamp': 'The only subtle entry is "../", because the main folder has no parent. Limit the subtraction at zero so the counter never goes negative.',
  'intuition-ignore-stay': '"./" names the folder you are already in, so there is no change to make. Skipping it costs nothing and keeps the loop simple.',
  'alt-folder-stack': 'One approach keeps a stack of folder names: push on a child, pop on "../", and report the stack size. It is correct, but it stores names that the answer never uses.',
  'alt-replay-prefix': 'Another approach recomputes the depth from the start after every entry by replaying the prefix. That repeats work, so n entries cost about n squared steps.',
  'alt-path-string': 'A third approach builds the full path string and counts the slashes at the end. The counting works, but the string grows with the walk and must be rescanned.',
  'selection-depth-counter': 'Choose the single depth counter: one integer, one pass, and constant extra space. The depth after the last entry is exactly the answer.',
  'impl-start': 'Set depth to 0 before reading any entry. This is the main folder, so the walk starts from a known position.',
  'impl-move': 'Each entry is one operation on the depth. The branch taken depends on whether the entry is "../", "./", or a child name.',
  'impl-done': 'After the loop, return depth. That single number is the answer to the question.',
}

const depthOf = frame => frame?.snapshot?.depth ?? 0

function depthBefore(run, frame) {
  const at = run.frames.indexOf(frame)
  return at > 0 ? depthOf(run.frames[at - 1]) : 0
}

const moveFrames = run => run.frames.filter(f => f.phase === 'move')
const doneFrame = run => run.frames.find(f => f.phase === 'done')

export function getLearningSteps({ scene, run }) {
  const title = scene.title ?? scene.id
  const beat = (narration, step) => ({ title, narration, step })
  const fallback = [beat(STATIC[scene.id] ?? scene.title ?? scene.id)]
  if (!run?.frames) return fallback

  const frameBeats = (frames, reasonOf, empty) => frames.length
    ? frames.map(f => beat(`${reasonOf(f)} ${f.message}`, f))
    : [beat(empty)]

  switch (scene.id) {
    case 'input-output': {
      const n = run.input.length
      return [beat(`${STATIC['input-output']} This input has ${n} ${n === 1 ? 'entry' : 'entries'}, and its output is ${run.result}.`)]
    }
    case 'answer-meaning': {
      const done = doneFrame(run)
      return [beat(`${STATIC['answer-meaning']} For this input the answer is ${run.result}.`, done)]
    }
    case 'req-start-main': {
      const start = run.frames.find(f => f.phase === 'start')
      return [beat(`${STATIC['req-start-main']} ${start?.message ?? ''}`.trim(), start)]
    }
    case 'req-enter-child':
      return frameBeats(moveFrames(run).filter(f => f.kind === 'down'), () => MOVE_REASON.down,
        'This input has no child-folder entry, so no step grows the depth. Every entry is a parent or current-folder move.')
    case 'req-stay-here':
      return frameBeats(moveFrames(run).filter(f => f.kind === 'stay'), () => MOVE_REASON.stay,
        'This input has no "./" entry, so no step is left unchanged. Every entry changes the depth.')
    case 'req-go-up':
      return frameBeats(moveFrames(run).filter(f => f.kind === 'up' && depthBefore(run, f) > 0), () => MOVE_REASON.up,
        'No parent step in this input starts below the main folder. The depth never drops here.')
    case 'req-answer-depth': {
      const done = doneFrame(run)
      return [beat(`${STATIC['req-answer-depth']} ${done?.message ?? ''}`.trim(), done)]
    }
    case 'edge-parent-at-root':
      return frameBeats(moveFrames(run).filter(f => f.kind === 'up' && depthBefore(run, f) === 0),
        () => '"../" from the main folder has no parent, so the depth is clamped at 0.',
        'This input never tries to go above the main folder. The clamp rule is not needed, so the depth counts normally.')
    case 'edge-only-descend': {
      const moves = moveFrames(run)
      const done = doneFrame(run)
      if (moves.length && moves.every(f => f.kind === 'down')) {
        return [beat(`Every entry in this walk is a child folder, so nothing ever goes back up. The depth therefore equals the number of entries, ${run.result}. Each entry adds exactly one level.`, done)]
      }
      return [beat('This input includes a parent or current-folder entry, so the depth is not simply the entry count. The same counter still gives the answer. Each entry is applied in order, so the final value is correct.', done)]
    }
    case 'edge-return-to-root': {
      const back = moveFrames(run).filter(f => f.kind === 'up' && depthBefore(run, f) === 1 && depthOf(f) === 0)
      return frameBeats(back, () => '"../" steps from depth 1 back to the main folder, so the walk ends exactly at the root.',
        'No step in this input returns from depth 1 to the main folder. The result is still the depth after the final entry.')
    }
    case 'edge-only-stay': {
      const moves = moveFrames(run)
      const done = doneFrame(run)
      if (moves.length && moves.every(f => f.kind === 'stay')) {
        return [beat('Every entry is "./", so the depth never changes. The final depth stays at 0 from start to finish. Each current-folder entry is read and then ignored.', done)]
      }
      return [beat('This input contains entries that move the depth, so it is not a walk of only current-folder entries. The counter still applies each entry in order to reach the answer.', done)]
    }
    case 'intuition-depth-counter':
    case 'intuition-clamp':
    case 'intuition-ignore-stay':
    case 'alt-folder-stack':
    case 'alt-replay-prefix':
    case 'alt-path-string':
    case 'selection-depth-counter':
      return fallback
    case 'impl-start': {
      const start = run.frames.filter(f => f.phase === 'start')
      return start.map(f => beat(`${STATIC['impl-start']} ${f.message}`, f))
    }
    case 'impl-move':
      return frameBeats(moveFrames(run), f => MOVE_REASON[f.kind] ?? STATIC['impl-move'], STATIC['impl-move'])
    case 'impl-done': {
      const done = run.frames.filter(f => f.phase === 'done')
      return done.map(f => beat(`${STATIC['impl-done']} ${f.message}`, f))
    }
    default:
      return fallback
  }
}
