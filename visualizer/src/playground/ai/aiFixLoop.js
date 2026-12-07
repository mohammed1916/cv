// "Fix with AI" as an agent loop: propose → check by running → if it fails, tell the agent exactly what went wrong
// and ask again. The rules that keep the loop honest:
//   - A connection problem is retried in place (up to CONNECTION_RETRIES) and does not count as a new attempt.
//   - A reply with no usable fix is an attempt that failed, and the agent is told why.
//   - Code the agent already tried is not run again: the agent is told to change approach.
//   - The user is asked to continue after each round and at ASK_AT_ATTEMPTS. Nothing runs forever unattended.
export const ASK_AT_ATTEMPTS = 5
export const ROUND_SIZES = [1, 2, 3]
export const CONNECTION_RETRIES = 2

const wait = (ms, signal) => new Promise((resolve) => {
  const timer = setTimeout(resolve, ms)
  signal?.addEventListener('abort', () => { clearTimeout(timer); resolve() }, { once: true })
})

const isConnectionFailure = (failure) =>
  failure?.code === 'NETWORK' || /network|timed out|timeout|failed to fetch|rate limit|\b(429|503)\b/i.test(failure?.message || '')

/** Plain-words outcome of one attempt, for the panel and for the record. */
export function attemptOutcome(attempt) {
  switch (attempt.kind) {
    case 'worked': return 'Worked'
    case 'error': return 'Ran with an error'
    case 'repeat': return 'Same code as an earlier attempt, not run again'
    case 'no-reply': return 'No usable fix in the reply'
    case 'connection': return 'Connection problem'
    case 'stopped': return 'Stopped by you'
    case 'setup': return 'AI connection not set up'
    case 'running': return 'Being checked by running it'
    default: return 'Waiting'
  }
}

// What the agent is told about each earlier attempt. Only facts it can act on.
function feedbackFor(attempt, repeatOf) {
  if (attempt.kind === 'error') return `Attempt ${attempt.n} ran and raised: ${attempt.reason}. Change the code so this error no longer happens.`
  if (attempt.kind === 'repeat') return `Attempt ${attempt.n} repeated the code of attempt ${repeatOf}, which already failed. Propose a different change.`
  if (attempt.kind === 'no-reply') return `Attempt ${attempt.n} had no usable fix (${attempt.reason}). Reply with the complete repaired source in the required format.`
  return null
}

/**
 * @param {object} options
 * @param {object} options.base  { source, inputSource, entry, error, instruction }
 * @param {number} options.roundSize  attempts per round before the user is asked to continue
 * @param {(opts: object) => Promise<object>} options.suggest  returns a proposal { source, inputSource, summary, raw }
 * @param {(proposal: object) => Promise<void>} options.verify  resolves when the proposal runs; rejects with the runtime error
 * @param {(attempts: object[]) => void} options.onUpdate
 * @param {(attemptCount: number) => Promise<'continue'|'stop'>} options.askToContinue
 * @param {AbortSignal} options.signal
 * @param {(ms: number, signal: AbortSignal) => Promise<void>} [options.pause]  for tests
 * @returns {Promise<{status: 'fixed'|'stopped'|'setup'|'empty', proposal?: object, attempts: object[], message?: string}>}
 */
export async function runAiFixLoop({ base, roundSize, suggest, verify, onUpdate, askToContinue, signal, pause = wait }) {
  const attempts = []
  const triedSources = new Map() // source text -> attempt number that tried it
  const size = ROUND_SIZES.includes(roundSize) ? roundSize : 1
  const publish = () => onUpdate(attempts.map((attempt) => ({ ...attempt })))

  while (true) {
    if (signal.aborted) return { status: 'stopped', attempts }

    const attempt = { n: attempts.length + 1, kind: 'running', status: 'running', reason: '', raw: '', summary: '' }
    attempts.push(attempt)
    publish()

    const feedback = attempts.slice(0, -1).map((earlier) => feedbackFor(earlier, triedSources.get(earlier.sourceKey))).filter(Boolean)
    const instruction = [base.instruction, ...feedback].filter(Boolean).join('\n')

    // Ask the agent. A connection problem is retried in place, so it does not use up an attempt.
    let proposal = null
    let failure = null
    for (let retries = 0; ; retries += 1) {
      try {
        proposal = await suggest({ ...base, instruction })
        break
      } catch (error) {
        if (signal.aborted) { failure = error; break }
        if (isConnectionFailure(error) && retries < CONNECTION_RETRIES) {
          attempt.kind = 'connection'
          attempt.reason = `Connection problem. Retrying (${retries + 1} of ${CONNECTION_RETRIES}).`
          publish()
          await pause(1000 * (retries + 1), signal)
          attempt.kind = 'running'
          attempt.reason = ''
          publish()
          continue
        }
        failure = error
        break
      }
    }

    if (signal.aborted) {
      attempt.kind = 'stopped'
      attempt.status = 'failed'
      attempt.reason = 'Stopped by you.'
      publish()
      return { status: 'stopped', attempts }
    }

    if (failure) {
      attempt.raw = failure?.raw ?? ''
      attempt.status = 'failed'
      if (failure?.code === 'MISSING_AI_SETUP') {
        attempt.kind = 'setup'
        attempt.reason = failure.message
        publish()
        return { status: 'setup', attempts, message: failure.message }
      }
      if (failure?.raw === '') {
        attempt.kind = 'no-reply'
        attempt.reason = 'The AI returned no response text.'
        publish()
        return { status: 'empty', attempts, message: 'The AI returned no response text, so the loop stopped. Check the connection or model, then try again.' }
      }
      attempt.kind = isConnectionFailure(failure) ? 'connection' : 'no-reply'
      attempt.reason = failure?.message || 'The reply could not be used.'
      publish()
    } else {
      attempt.raw = proposal.raw ?? ''
      attempt.summary = proposal.summary ?? ''
      attempt.sourceKey = proposal.source
      const earlier = triedSources.get(proposal.source)
      if (earlier !== undefined) {
        attempt.kind = 'repeat'
        attempt.status = 'failed'
        attempt.reason = `Same code as attempt ${earlier}. Not run again.`
        publish()
      } else {
        triedSources.set(proposal.source, attempt.n)
        try {
          await verify(proposal)
          attempt.kind = 'worked'
          attempt.status = 'fixed'
          publish()
          return { status: 'fixed', proposal, attempts }
        } catch (error) {
          if (signal.aborted) {
            attempt.kind = 'stopped'
            attempt.status = 'failed'
            attempt.reason = 'Stopped by you.'
            publish()
            return { status: 'stopped', attempts }
          }
          attempt.kind = 'error'
          attempt.status = 'failed'
          attempt.reason = error?.message || 'The fix could not be checked.'
          publish()
        }
      }
    }

    const done = attempts.length
    if (done % size === 0 || done === ASK_AT_ATTEMPTS) {
      const decision = await askToContinue(done)
      if (decision !== 'continue' || signal.aborted) return { status: 'stopped', attempts }
    }
  }
}
