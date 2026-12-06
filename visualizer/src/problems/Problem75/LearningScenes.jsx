// Guided-story scenes for Sort Colors. Every frame picture is drawn from the same trace frames the code line describes.
import { buildTrace, parseInput } from './algorithm.js'

// Authored sample inputs (not statement examples). Used by scenes that do not depend on the user's run.
const SAMPLE_TEXT = {
  start: '[1,2,0,1]',
  swapBlue: '[2,2,0]',
  onlyWhite: '[1,1,1]',
  single: '[0]',
}

const sampleTrace = key => buildTrace(parseInput(SAMPLE_TEXT[key]))

const IMPLEMENTATION_FILTERS = {
  'impl-init': frame => frame.phase === 'init',
  'impl-check': frame => frame.phase === 'check',
  'impl-red': frame => frame.phase === 'place_lo' && frame.inspectIndex !== null,
  'impl-white': frame => frame.phase === 'skip' && frame.inspectIndex !== null,
  'impl-blue': frame => frame.phase === 'place_hi' && frame.inspectIndex !== null,
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-init': 'Set lo, mid and hi. Nothing has been inspected, so the whole array is the unknown region.',
  'impl-check': 'Read nums[mid]. Its value alone decides which region it joins, so mid is the only index that is inspected.',
  'impl-red': 'A 0 at mid is swapped with the red boundary at lo. Both lo and mid move forward because the value now at lo is settled.',
  'impl-white': 'A 1 already sits in the white region, so no swap is needed. Only mid moves forward.',
  'impl-blue': 'A 2 is swapped with the blue boundary at hi. hi moves back, but mid stays, because the value that just arrived has not been inspected.',
  'impl-done': 'mid has passed hi, so the unknown region is empty and the array is partitioned into 0s, 1s and 2s.',
}

const SCENE_TEXT = {
  'intuition-regions': 'The array is kept in four regions: 0s before lo, 1s between lo and mid, unknown values between mid and hi, and 2s after hi. Each step shrinks the unknown region, so the array is finished when it is empty.',
  'intuition-one-look': 'Each value is inspected once. A 0 or 2 is moved to its region by one swap, and a 1 needs no swap. Moving the 2 does not advance mid, so the value that arrives there is checked on the next step.',
  'edge-single': 'With one value the loop runs once at most, and the array is already sorted. This case checks that lo, mid and hi do not move out of range.',
  'edge-only-ones': 'When every value is 1, every step only advances mid. No swaps happen, and the array is returned unchanged.',
}

const SCENE_SAMPLE = {
  'intuition-regions': 'start',
  'intuition-one-look': 'swapBlue',
  'edge-single': 'single',
  'edge-only-ones': 'onlyWhite',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Shows the array as cells coloured by region. Labels R, W, ? and B are printed, so the regions are not colour-only.
const REGION_LABEL = { red: 'R', white: 'W', unknown: '?', blue: 'B' }
const REGION_STYLE = {
  red: { background: '#fecaca', color: '#0f172a' },
  white: { background: '#e5e7eb', color: '#0f172a' },
  unknown: { background: '#fef08a', color: '#0f172a', border: '1px dashed #a16207' },
  blue: { background: '#bfdbfe', color: '#0f172a' },
}

function regionOf(index, frame) {
  if (index < frame.lo) return 'red'
  if (index < frame.mid) return 'white'
  if (index <= frame.hi) return 'unknown'
  return 'blue'
}

function RegionArray({ frame }) {
  const { nums, lo, mid, hi } = frame
  const counts = {
    red: lo,
    white: Math.max(0, mid - lo),
    unknown: Math.max(0, hi - mid + 1),
    blue: Math.max(0, nums.length - hi - 1),
  }
  return <div>
    <ul aria-label="Region sizes" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0, margin: '8px 0' }}>
      <li>Red 0s: {counts.red}</li>
      <li>White 1s: {counts.white}</li>
      <li>Unknown: {counts.unknown}</li>
      <li>Blue 2s: {counts.blue}</li>
    </ul>
    <div aria-label="Array being partitioned" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {nums.map((value, index) => {
        const region = regionOf(index, frame)
        const ring = index === frame.inspectIndex ? '3px solid #7c3aed' : index === frame.swapA || index === frame.swapB ? '2px solid #dc2626' : '1px solid var(--border)'
        const marks = [['lo', lo], ['mid', mid], ['hi', hi]].filter(([, p]) => p === index).map(([name]) => name).join(' ')
        return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 34 }}>
          <small style={{ color: '#1d4ed8', fontWeight: 700, minHeight: 16 }}>{marks}</small>
          <span style={{ width: 34, height: 44, borderRadius: 6, border: ring, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', ...REGION_STYLE[region] }}>
            <strong>{value}</strong>
            <small>{REGION_LABEL[region]}</small>
          </span>
          <small style={{ color: 'var(--text-muted)' }}>{index}</small>
        </div>
      })}
    </div>
    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Labels: R red, W white, ? unknown, B blue.</p>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? run?.frames?.[0] ?? sampleTrace(SCENE_SAMPLE[scene.id] ?? 'start').frames[0]
  if (!frame) return null
  return <section aria-label={scene.title}>
    <RegionArray frame={frame} />
    {frame.compare && <p>{frame.compare.verdict}</p>}
  </section>
}
