// Killing a process also kills every descendant, so collect the subtree of the kill target by depth-first search
// over a parent -> children map built from the parallel pid and ppid lists.

// Visual limit (not a solver limit): the trace stores the whole children map and call stack in every frame.
export const VISUAL_PROCESS_LIMIT = 200

export const phases = [
  { id: 'init', label: 'Start', description: 'Create the children map and the empty killed list.' },
  { id: 'read', label: 'Read pair', description: 'Read one (process, parent) pair and add the process to its parent children list.' },
  { id: 'traverse', label: 'Enter dfs', description: 'Enter dfs for a process. The call stack gains a frame.' },
  { id: 'kill', label: 'Kill', description: 'Add the current process to the killed list.' },
  { id: 'cascade', label: 'Visit children', description: 'Look at the direct children of the current process; each one must be killed too.' },
  { id: 'return', label: 'Return', description: 'A child call has finished, or this call has no more children to visit, so control returns.' },
  { id: 'done', label: 'Complete', description: 'Return every killed process.' },
]

// Input is a JSON object {"pid": [...], "ppid": [...], "kill": k}. pid and ppid have the same length, pid holds
// unique numbers, and kill must be one of the pid values (this trace assumes that; the official statement is unverified here).
export function parseInput(text) {
  let source
  try {
    source = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with pid, ppid and kill, such as {"pid": [1, 2], "ppid": [0, 1], "kill": 1}.')
  }
  if (!source || typeof source !== 'object' || Array.isArray(source)) throw new Error('Input must be a JSON object with pid, ppid and kill.')
  const { pid, ppid, kill } = source
  if (!Array.isArray(pid) || !Array.isArray(ppid)) throw new Error('pid and ppid must both be arrays.')
  if (pid.length !== ppid.length) throw new Error('pid and ppid must have the same length.')
  if (pid.some(value => !Number.isFinite(value))) throw new Error('Every pid value must be a number.')
  if (ppid.some(value => !Number.isFinite(value))) throw new Error('Every ppid value must be a number.')
  if (new Set(pid).size !== pid.length) throw new Error('Process IDs in pid must be unique.')
  if (!Number.isFinite(kill)) throw new Error('kill must be a number.')
  if (!pid.includes(kill)) throw new Error(`kill must be one of the pid values; ${kill} is not listed.`)
  return { pid: [...pid], ppid: [...ppid], kill }
}

export function buildTrace({ pid, ppid, kill }) {
  if (pid.length > VISUAL_PROCESS_LIMIT) {
    throw new Error(`Visual limit: at most ${VISUAL_PROCESS_LIMIT} processes are traced. The search itself has no such limit.`)
  }
  const children = new Map()
  const killed = []
  const callStack = []
  const frames = []

  const snap = extra => ({
    phase: 'init', activeLine: 2, message: '', why: '', compare: null, currentProcess: null, parentProcess: null, nextChild: null, returningFrom: null,
    childrenToVisit: [], killedOrder: killed.slice(), result: null, done: false,
    callStack: callStack.map(frame => ({ ...frame, children: [...frame.children] })),
    childrenSnapshot: Array.from(children, ([parent, list]) => ({ parent, children: [...list] })),
    ...extra,
  })

  frames.push(snap({ phase: 'init', activeLine: 2,
    why: `We do this step for each process and repeat it on the call stack until every descendant of the kill target is killed, then stop and return the list. First we build the children map from the ${pid.length} (process, parent) pair${pid.length === 1 ? '' : 's'}.`,
    message: 'Create children, a map from each parent process to its direct child processes.' }))

  pid.forEach((child, index) => {
    const parent = ppid[index]
    if (!children.has(parent)) children.set(parent, [])
    children.get(parent).push(child)
    frames.push(snap({
      phase: 'read', activeLine: 4, currentProcess: child, parentProcess: parent,
      why: `Pair ${index + 1} says process ${child} has parent ${parent}. The map is keyed by the parent, so ${child} is added to children[${parent}].`,
      message: `Read process ${child} with parent ${parent}. Add ${child} to children[${parent}].`,
    }))
  })

  frames.push(snap({ phase: 'init', activeLine: 5,
    why: 'The children map is complete. Next, the killed list is created empty, and the search will append each process it reaches.',
    message: 'Create the killed list. DFS will append every process it reaches.' }))

  function top() {
    return callStack.length - 1
  }

  function dfs(process, parent) {
    const kids = [...(children.get(process) ?? [])]
    callStack.push({ processId: process, parentProcess: parent, children: kids, childIndex: 0, state: 'entered' })
    frames.push(snap({
      phase: 'traverse', activeLine: 6, currentProcess: process, parentProcess: parent, childrenToVisit: kids.slice(),
      why: parent === null
        ? `The kill target ${process} starts the search, so its call goes on the stack first. It has ${kids.length} direct child${kids.length === 1 ? '' : 'ren'}.`
        : `dfs(${process}) was called by its parent ${parent}, so it is pushed on the stack. It has ${kids.length} direct child${kids.length === 1 ? '' : 'ren'}.`,
      message: parent === null
        ? `Start dfs(${process}). This is the process explicitly requested for termination.`
        : `Enter dfs(${process}) from parent process ${parent}.`,
    }))

    killed.push(process)
    callStack[top()] = { ...callStack[top()], state: 'killed' }
    frames.push(snap({
      phase: 'kill', activeLine: 7, currentProcess: process, parentProcess: parent, childrenToVisit: kids.slice(),
      why: `Process ${process} is part of the cascade, so it is appended to the killed list now. Its own children are handled next.`,
      message: `Kill process ${process}. The killed processes are now [${killed.join(', ')}].`,
    }))

    if (kids.length === 0) {
      frames.push(snap({
        phase: 'cascade', activeLine: 8, currentProcess: process, parentProcess: parent,
        why: `Process ${process} has no children in the map, so the loop over children has nothing to run. This branch stops cascading here.`,
        message: `Process ${process} has no children, so this branch cannot cascade further.`,
      }))
    }

    kids.forEach((child, k) => {
      callStack[top()] = { ...callStack[top()], childIndex: k, state: 'visiting-child' }
      frames.push(snap({
        phase: 'cascade', activeLine: 8, currentProcess: process, parentProcess: parent, nextChild: child, childrenToVisit: kids.slice(k),
        why: `Child ${k + 1} of ${kids.length} for process ${process} is ${child}. The loop takes it now, because killing ${process} also kills every descendant.`,
        message: `Process ${process} owns child ${child}. Killing a process also kills all descendants, so recurse into dfs(${child}).`,
      }))
      frames.push(snap({
        phase: 'traverse', activeLine: 9, currentProcess: process, parentProcess: parent, nextChild: child, childrenToVisit: kids.slice(k),
        why: `The recursive call dfs(${child}) goes deeper. ${process} waits on the stack until ${child} and its subtree are finished.`,
        message: `Call dfs(${child}) from dfs(${process}).`,
      }))
      dfs(child, process)
      callStack[top()] = { ...callStack[top()], childIndex: k + 1, state: 'resumed' }
      frames.push(snap({
        phase: 'return', activeLine: 8, currentProcess: process, parentProcess: parent, returningFrom: child, childrenToVisit: kids.slice(k + 1),
        why: k + 1 < kids.length
          ? `Backtrack: dfs(${child}) is finished, so control returns to dfs(${process}). Child ${k + 2} of ${kids.length} remains, so the loop continues.`
          : `Backtrack: dfs(${child}) is finished, so control returns to dfs(${process}). It was the last child, so the loop stops here.`,
        message: `dfs(${child}) finished. Resume dfs(${process}) and check whether another child remains.`,
      }))
    })

    callStack[top()] = { ...callStack[top()], state: 'returning' }
    frames.push(snap({
      phase: 'return', activeLine: 6, currentProcess: process, parentProcess: parent, returningFrom: process,
      why: parent === null
        ? `Backtrack: every descendant of the kill target ${process} has been handled, so the search stops here and pops its frame.`
        : `Backtrack: every descendant of ${process} has been handled, so dfs(${process}) returns and the stack drops back to ${parent}.`,
      message: `All descendants of process ${process} have been handled. Return from dfs(${process}).`,
    }))
    callStack.pop()
  }

  frames.push(snap({ phase: 'traverse', activeLine: 10, currentProcess: kill,
    why: `The kill target is ${kill}. The cascade starts by calling dfs(${kill}), and it will recurse until no child is left.`,
    message: `Begin the cascade from process ${kill} by calling dfs(${kill}).` }))
  dfs(kill, null)

  const result = killed.slice()
  frames.push(snap({
    phase: 'done', activeLine: 11, currentProcess: null, killedOrder: result.slice(), result: result.slice(), done: true,
    why: `The search has backtracked out of every call, so no more children remain. The killed list is returned as [${result.join(', ')}].`,
    message: `DFS is complete. Return every killed process: [${result.join(', ')}].`,
  }))

  return { input: { pid: [...pid], ppid: [...ppid], kill }, result, frames }
}

export const code = [
  'FUNCTION killProcess(pid, ppid, kill)',
  '  children ← map from parent to list of child processes',
  '  FOR EACH (child, parent) IN zip(pid, ppid)',
  '    APPEND child TO children[parent]',
  '  killed ← empty list',
  '  FUNCTION dfs(process)',
  '    APPEND process TO killed',
  '    FOR EACH child IN children[process]',
  '      CALL dfs(child)',
  '  CALL dfs(kill)',
  '  RETURN killed',
]

export const python = `def kill_process(pid, ppid, kill):
    children = {}
    for child, parent in zip(pid, ppid):
        children.setdefault(parent, []).append(child)
    killed = []
    def dfs(process):
        killed.append(process)
        for child in children.get(process, []):
            dfs(child)
    dfs(kill)
    return killed`

// Pseudocode line -> Python line (the two bodies line up one for one).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11 }
