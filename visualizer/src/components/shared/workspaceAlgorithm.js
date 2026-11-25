// Shared contract for problem algorithm modules rendered by AlgorithmWorkspace.
//
// A module supplies: parseInput(text) -> parsed input, buildTrace(parsed) -> run
// with `frames`, `code` (pseudocode), `python`, `pythonLineMap` and `phases`.
// These helpers normalise the code shape and fail fast on frames that name an
// unknown phase or a pseudocode line that does not exist, instead of silently
// highlighting nothing.

// Accepts a multi-line string or an array of strings / {line,text} objects.
export function codeLines(code) {
  if (typeof code === 'string') return code.split('\n').map((text, index) => ({ line: index + 1, text }))
  if (!Array.isArray(code)) throw new Error('Pseudocode must be a string or an array of lines.')
  return code.map((entry, index) =>
    typeof entry === 'string' ? { line: index + 1, text: entry } : { line: entry.line ?? index + 1, text: entry.text })
}

export function defineWorkspaceAlgorithm(parts) {
  const lines = codeLines(parts.code)
  const phases = parts.phases ?? []
  if (phases.length === 0) throw new Error('A workspace algorithm needs at least one phase.')
  return { ...parts, code: lines }
}

// Throws on the first frame that names an unknown phase or a missing pseudocode line.
export function assertWorkspaceRun(definition, run) {
  const phaseIds = new Set(definition.phases.map(phase => phase.id))
  const lineCount = definition.code.length
  if (!run || !Array.isArray(run.frames) || run.frames.length === 0) throw new Error('The trace has no frames.')
  run.frames.forEach((frame, index) => {
    if (!phaseIds.has(frame.phase)) throw new Error(`Frame ${index} uses unknown phase "${frame.phase}".`)
    if (!Number.isInteger(frame.activeLine) || frame.activeLine < 1 || frame.activeLine > lineCount) {
      throw new Error(`Frame ${index} highlights pseudocode line ${frame.activeLine}, but only ${lineCount} lines exist.`)
    }
  })
  return run
}
