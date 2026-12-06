import View from './View'
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const VOWELS = ['a', 'e', 'i', 'o', 'u']

// One row of five cells. Highlighted cells are the ones the current scene is about.
function VowelCells({ row, focus = [], label }) {
  return <div aria-label={label} style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(56px, 1fr))', gap: 6, margin: '8px 0' }}>
    {row.map((value, c) => {
      const hot = focus.includes(c)
      return <div key={c} style={{
        textAlign: 'center', borderRadius: 6, padding: '6px 4px', border: '1px solid var(--border)',
        background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        fontWeight: hot ? 700 : 400,
      }}>
        <div style={{ fontSize: 12 }}>ends {VOWELS[c]}</div>
        <div style={{ fontFamily: 'monospace', fontSize: 18 }}>{value}</div>
      </div>
    })}
  </div>
}

// Shows how each column of the new row is built: the old count plus the running value to its left.
function ExtendEquations({ prev, next }) {
  return <ol aria-label="Column updates" style={{ fontFamily: 'monospace', margin: 0 }}>
    {VOWELS.map((vowel, v) => {
      if (v === 0) return <li key={v}>{vowel}: stays {next[0]} (only the single-vowel string)</li>
      return <li key={v}>{vowel}: {prev[v]} + {next[v - 1]} (ends {VOWELS[v - 1]}) = {next[v]}</li>
    })}
  </ol>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const framed = beats.filter(beat => beat.step).at(-1)
  const rows = framed?.step?.snapshot.rows ?? []
  const last = rows.at(-1)

  let visual = null
  if (scene.id === 'build-start' && framed) {
    visual = <VowelCells row={rows[0]} focus={[0, 1, 2, 3, 4]} label="Length one row" />
  } else if (scene.id === 'build-extend' && framed && rows.length >= 2) {
    const prev = rows[rows.length - 2]
    visual = <>
      <VowelCells row={prev} label="Previous row" />
      <p>Each column is updated left to right, so the new row is:</p>
      <VowelCells row={last} focus={[1, 2, 3, 4]} label="New row" />
      <ExtendEquations prev={prev} next={last} />
    </>
  } else if (scene.id === 'build-done' && framed) {
    visual = <>
      <VowelCells row={last} focus={[0, 1, 2, 3, 4]} label="Last row" />
      <p>Sum of the five cells: {last.join(' + ')} = <output>{framed.step.result}</output></p>
    </>
  } else if (scene.id === 'running-sum' || scene.id === 'row-by-row' || scene.id === 'last-vowel') {
    const shown = run.rows?.at(-1) ?? [1, 1, 1, 1, 1]
    visual = <VowelCells row={shown} focus={scene.id === 'running-sum' ? [1] : []} label="Current row" />
  }

  return <div style={{ display: 'grid', gap: 12 }}>
    {beats.map((beat, i) => <p key={i}>{beat.narration}</p>)}
    {visual}
    {framed && <View run={run} step={framed.step} />}
  </div>
}
