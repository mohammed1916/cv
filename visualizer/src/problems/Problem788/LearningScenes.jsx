import { useMemo, useState } from 'react'
import { buildTrace } from './algorithm'

export const SCENES = [
  { id: 'digits', title: 'Check the digits of one number' },
  { id: 'scan', title: 'Scan from 1 to n' },
  { id: 'result', title: 'Read the count' },
]

const MAX_SCAN_BEATS = 12

const OUTCOME = {
  invalid: {
    title: 'A forbidden digit',
    narration: 'Digits 3, 4 and 7 have no rotated form, so the whole number is rejected as soon as one appears.',
  },
  same: {
    title: 'Only self-matching digits',
    narration: 'Every digit is 0, 1 or 8, so each rotates to itself. The number is valid but unchanged, so it is skipped.',
  },
  good: {
    title: 'A good number',
    narration: 'Every digit rotates to a valid digit, and at least one of 2, 5, 6 or 9 changes. The number is counted.',
  },
}

export function getLearningSteps({ scene, run }) {
  const frames = run.frames
  const n = run.input
  const last = frames[frames.length - 1]

  if (scene === 'digits') {
    const beats = []
    for (const kind of ['invalid', 'same', 'good']) {
      const frame = frames.find(f => f.phase === kind)
      if (!frame) continue
      beats.push({
        title: `Example ${frame.x}: ${OUTCOME[kind].title}`,
        narration: `Read the digits ${frame.digits} from left to right. ${OUTCOME[kind].narration}`,
        frame,
      })
    }
    return beats
  }

  if (scene === 'scan') {
    const beats = [{
      title: 'Start the scan',
      narration: `Begin at 1 with a count of 0. Each number up to ${n} gets the same check.`,
      frame: frames[0],
    }]
    const step = Math.max(1, Math.ceil(n / MAX_SCAN_BEATS))
    for (let x = 1; x <= n; x += step) {
      const frame = frames[x]
      beats.push({
        title: `Number ${frame.x}`,
        narration: `Check ${frame.x}: ${OUTCOME[frame.phase]?.title.toLowerCase() ?? 'checked'}. The running count is ${frame.count}.`,
        frame,
      })
    }
    beats.push({
      title: 'Scan finished',
      narration: `Every number up to ${n} has been checked. Beats are sampled for large n, so not every number has its own step.`,
      frame: last,
    })
    return beats
  }

  if (scene === 'result') {
    return [{
      title: 'The count',
      narration: `There are ${last.count} good numbers between 1 and ${n}. That count is the answer.`,
      frame: last,
    }]
  }

  return []
}

export default function Problem788LearningScenes({ run: runProp, initialScene = 'digits' }) {
  const [scene, setScene] = useState(initialScene)
  const [index, setIndex] = useState(0)
  const run = useMemo(() => runProp ?? buildTrace(12), [runProp])
  const beats = useMemo(() => getLearningSteps({ scene, run }), [scene, run])
  const position = Math.min(index, Math.max(beats.length - 1, 0))
  const beat = beats[position]

  const chooseScene = id => {
    setScene(id)
    setIndex(0)
  }

  return (
    <section aria-label="Learning scenes for rotated digits">
      <nav aria-label="Scenes">
        {SCENES.map(item => (
          <button key={item.id} type="button" aria-pressed={item.id === scene} onClick={() => chooseScene(item.id)}>
            {item.title}
          </button>
        ))}
      </nav>
      {beat ? (
        <article>
          <h3>{beat.title}</h3>
          <p>{beat.narration}</p>
          <p>Current number: {beat.frame.x || '-'}. Counted so far: {beat.frame.count}.</p>
          <div>
            <button type="button" disabled={position === 0} onClick={() => setIndex(position - 1)}>Previous</button>
            <span> Step {position + 1} of {beats.length} </span>
            <button type="button" disabled={position >= beats.length - 1} onClick={() => setIndex(position + 1)}>Next</button>
          </div>
        </article>
      ) : null}
    </section>
  )
}
