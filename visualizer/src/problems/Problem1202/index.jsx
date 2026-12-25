import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import './SmallestStringWithSwaps.css'
import DisjointSetView from '../../components/shared/DisjointSetView'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, inputLabel, complexity, examples } from './algorithm'

const definition = {
  number: meta.number, phases, parse: parseInput, build: buildTrace, code, python, pythonLineMap, inputLabel,
  question: "Given pairs of swappable positions in a string, return the smallest string reachable by those swaps.",
  intuition: "We join the two components of each swap pair and repeat until every pair has been read, then sort the letters inside each component.",
  approaches: [
    { name: "Union-find and sorted groups", intuition: "Join swappable positions with union-find, then place each group's sorted letters into its positions.", time: "O(n log n)", space: "O(n)" },
  ],
  url: `https://leetcode.com/problems/${meta.slug}/`, complexity, examples,
}

// Union-find state for this problem: the parent forest, then one row per group showing its members,
// the letters at those members, the sorted letters, and the positions they are written back to.
function rootOf(parent, i) {
  let x = i
  while (parent[x] !== x) x = parent[x]
  return x
}

function groupsOf(parent) {
  const groups = new Map()
  parent.forEach((_, i) => {
    const root = rootOf(parent, i)
    if (!groups.has(root)) groups.set(root, [])
    groups.get(root).push(i)
  })
  return [...groups.entries()].map(([root, members]) => ({ root, members }))
}

function GroupTable({ letters, parent, result, activeGroup }) {
  const groups = groupsOf(parent)
  return (
    <section aria-label="Groups and members" className="sw-groups">
      <h4>Groups: members, their letters, and the sorted letters placed back</h4>
      {groups.map(({ root, members }) => {
        const chars = members.map(i => letters[i])
        const sorted = [...chars].sort()
        const active = activeGroup && activeGroup.length === members.length && activeGroup.every((m, k) => m === members[k])
        return (
          <div key={root} className={`sw-group${active ? ' sw-group--active' : ''}`}>
            <span className="sw-group-root">root {root}</span>
            <span className="sw-members" aria-label="members">
              {members.map(i => <code key={i} title="position and letter">{i}:{letters[i]}</code>)}
            </span>
            <span className="sw-arrow" aria-hidden="true">→</span>
            <span className="sw-sorted" aria-label="sorted letters">{sorted.join(' ')}</span>
            <span className="sw-positions" aria-label="written back to positions">at {members.join(', ')}</span>
          </div>
        )
      })}
      <p className="sw-result">Result so far: <strong>{result}</strong></p>
    </section>
  )
}

export default function SmallestStringWithSwapsVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const { letters, result, parent, group } = step.snapshot
    const sizeOf = i => groupsOf(parent).find(g => g.members.includes(i))?.members.length ?? 1
    return <>
      <DisjointSetView
        parent={parent}
        size={parent.map((_, i) => sizeOf(i))}
        labels={letters.map((ch, i) => `${i}:${ch}`)}
      />
      <GroupTable letters={letters} parent={parent} result={result} activeGroup={group} />
      <p>Original: {letters.join('')} · Current: {result}</p>
    </>
  }} renderReasoning={() => <p><strong>Components:</strong> positions linked by any chain of allowed swaps can exchange letters freely, so each component is sorted independently. Each row lists a group's members, the letters they hold, and the sorted letters written back to those positions.</p>} />
}
