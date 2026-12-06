import { useMemo, useState } from 'react'
import { buildTrace } from './algorithm'

export const SCENES = [
  { id: 'idea', title: 'The key idea' },
  { id: 'tally', title: 'Tally the answers' },
  { id: 'groups', title: 'Fill colour groups' },
  { id: 'total', title: 'Total' },
]

const MAX_GROUP_BEATS = 12

function groupBeatFrames(frames) {
  const groupFrames = frames.filter(f => f.phase === 'group')
  if (groupFrames.length <= MAX_GROUP_BEATS) return groupFrames
  // Evenly spaced picks that always include the first and last group frame.
  // Each frame carries cumulative groups and total, so any pick is self-consistent.
  const picks = []
  for (let i = 0; i < MAX_GROUP_BEATS; i++) {
    picks.push(groupFrames[Math.round((i * (groupFrames.length - 1)) / (MAX_GROUP_BEATS - 1))])
  }
  return picks
}

function beatsFor(scene, frames) {
  const first = frames[0]
  const tally = frames.find(f => f.phase === 'count')
  const last = frames.at(-1)
  const groupFrames = groupBeatFrames(frames)
  const omitted = frames.filter(f => f.phase === 'group').length - groupFrames.length

  const groupBeats = groupFrames.map((frame, i) => {
    const g = frame.groups.at(-1)
    const plural = g.count === 1 ? '' : 's'
    const note = omitted > 0 && i === 0 ? ` (showing ${groupFrames.length} of ${groupFrames.length + omitted} answer groups)` : ''
    return {
      title: `Answer ${g.answer}: ${g.need} group${g.need === 1 ? '' : 's'}${note}`,
      narration: `${g.count} rabbit${plural} gave the answer ${g.answer}. Each colour group has ${g.size} slots, so they need ${g.need} group${g.need === 1 ? '' : 's'}, which counts ${g.added} rabbits including silent ones. Running total: ${frame.total}.`,
      frame,
    }
  })

  const all = {
    idea: [{
      title: 'Each answer defines a group size',
      narration: 'A rabbit that answers a sees a other rabbits of its colour, so its colour has a + 1 rabbits. Rabbits giving the same answer can share groups of that size.',
      frame: first,
    }],
    tally: tally ? [{
      title: 'Count how many rabbits gave each answer',
      narration: `Each distinct answer is handled as one batch. Tallies: ${frames.filter(f => f.phase === 'group').at(-1).groups.map(g => `answer ${g.answer} ${g.count} time${g.count === 1 ? '' : 's'}`).join(', ')}.`,
      frame: tally,
    }] : [],
    groups: groupBeats,
    total: [{
      title: 'Minimum number of rabbits',
      narration: `Adding every group gives the minimum: ${last.total} rabbits in the forest.`,
      frame: last,
    }],
  }

  if (scene && all[scene]) return all[scene]
  return [...all.idea, ...all.tally, ...all.groups, ...all.total]
}

export function getLearningSteps({ scene, run }) {
  const trace = run && Array.isArray(run.frames) ? run : buildTrace(run)
  return beatsFor(scene, trace.frames)
}

export default function RabbitsLearningScenes({ answers = [1, 1, 2] }) {
  const [sceneId, setSceneId] = useState(SCENES[0].id)
  const [index, setIndex] = useState(0)
  const trace = useMemo(() => buildTrace(answers), [answers])
  const beats = useMemo(() => getLearningSteps({ scene: sceneId, run: trace }), [sceneId, trace])
  const beat = beats[Math.min(index, beats.length - 1)]

  const pick = id => { setSceneId(id); setIndex(0) }

  return (
    <section aria-label="Rabbits in forest learning scenes">
      <nav style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {SCENES.map(s => (
          <button key={s.id} type="button" aria-pressed={s.id === sceneId} onClick={() => pick(s.id)}>{s.title}</button>
        ))}
      </nav>
      {beat ? (
        <article>
          <h3>{beat.title}</h3>
          <p>{beat.narration}</p>
          <div aria-label="Colour groups" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {beat.frame.groups.map(g => (
              <div key={g.answer} style={{ border: '1px solid currentColor', borderRadius: 6, padding: 6 }}>
                <div>Answer {g.answer}</div>
                <div>{'●'.repeat(Math.min(g.count, 20))} {g.count} said it</div>
                <div>{g.need} group{g.need === 1 ? '' : 's'} of {g.size}</div>
              </div>
            ))}
          </div>
          <p>Total so far: {beat.frame.total}</p>
          <div>
            <button type="button" disabled={index <= 0} onClick={() => setIndex(index - 1)}>Previous</button>{' '}
            <button type="button" disabled={index >= beats.length - 1} onClick={() => setIndex(index + 1)}>Next</button>
          </div>
        </article>
      ) : null}
    </section>
  )
}
