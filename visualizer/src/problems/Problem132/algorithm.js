export const CODE = [
  "def minCut(s):",
  "    n = len(s)",
  "    dp = list(range(n))  # max cuts",
  "    for mid in range(n):",
  "        # odd length palindromes",
  "        l, r = mid, mid",
  "        while l >= 0 and r < n and s[l] == s[r]:",
  "            dp[r] = 0 if l == 0 else min(dp[r], dp[l - 1] + 1)",
  "            l -= 1; r += 1",
  "        # even length palindromes",
  "        l, r = mid, mid + 1",
  "        while l >= 0 and r < n and s[l] == s[r]:",
  "            dp[r] = 0 if l == 0 else min(dp[r], dp[l - 1] + 1)",
  "            l -= 1; r += 1",
  "    return dp[-1] if n else 0",
];

export function parseMinCutInput(input) {
  let val = input;
  if (val !== null && typeof val === "object") {
    if (typeof val.s === "string") val = val.s;
    else if (typeof val.input === "string") val = val.input;
  }
  if (typeof val !== "string") {
    throw new Error("Input must be a string");
  }
  let str = val.trim();
  if (
    (str.startsWith('"') && str.endsWith('"')) ||
    (str.startsWith("'") && str.endsWith("'"))
  ) {
    str = str.slice(1, -1).trim();
  }
  if (str.length < 1) {
    throw new Error("String cannot be empty (length must be between 1 and 30)");
  }
  if (str.length > 30) {
    throw new Error(`String length (${str.length}) exceeds maximum limit of 30 characters`);
  }
  if (!/^[a-zA-Z]+$/.test(str)) {
    throw new Error("String must contain English letters only");
  }
  return str.toLowerCase();
}

// One plain sentence per frame, written from that frame's own values.
function whyFor({ phase, mid, expansionType, l, r, comparing, prevValue, updatedIndex, dp, improved, minCuts, s, palindromeSpan }) {
  const n = s.length
  if (phase === "init") {
    return `Each prefix starts with its own cut count, so dp = [${dp.join(", ")}] is a safe upper bound to improve.`
  }
  if (phase === "loop") {
    if (l === null) return `Centre ${mid} ('${s[mid]}') is the next candidate to expand outward.`
    if (palindromeSpan === null) {
      if (expansionType === "even" && r >= n) return `Nothing sits to the right of index ${mid}, so there are no even palindromes here.`
      return expansionType === "odd"
        ? `Odd palindromes from centre ${mid} begin with the single character at index ${mid}.`
        : `Even palindromes from centre ${mid} begin across the seam between indexes ${mid} and ${mid + 1}.`
    }
    return l >= 0 && r < n
      ? `Wings move to l = ${l} and r = ${r}, so the next outer pair is checked.`
      : `The loop stops here because the pointers left the string at l = ${l} and r = ${r}, so centre ${mid} is finished.`
  }
  if (phase === "check" && comparing) {
    return comparing.match
      ? `s[${comparing.l}] and s[${comparing.r}] are both '${comparing.leftChar}', so s[${comparing.l}..${comparing.r}] is a palindrome.`
      : `The loop stops here because s[${comparing.l}] is '${comparing.leftChar}' but s[${comparing.r}] is '${comparing.rightChar}', so no wider palindrome exists around this centre.`
  }
  if (phase === "dp") {
    return improved
      ? `dp[${updatedIndex}] drops from ${prevValue} to ${dp[updatedIndex]} using the palindrome that starts at index ${l}.`
      : `dp[${updatedIndex}] stays at ${dp[updatedIndex]}, because the palindrome from index ${l} does not beat ${prevValue}.`
  }
  if (phase === "done") {
    return `dp[${n - 1}] holds ${minCuts}, the fewest cuts needed to split all of "${s}" into palindromes.`
  }
  return ""
}

// Compare the two characters on check frames, and the old and new dp value on dp frames.
function compareForFrame({ phase, comparing, prevValue, updatedIndex, dp, improved }) {
  if (phase === "check" && comparing) {
    return {
      left: { label: `s[${comparing.l}]`, value: comparing.leftChar },
      right: { label: `s[${comparing.r}]`, value: comparing.rightChar },
      op: comparing.match ? "===" : "!==",
      verdict: comparing.match ? "Equal, so this span is a palindrome." : "Different, so this expansion stops.",
    };
  }
  if (phase === "dp" && updatedIndex !== null) {
    return {
      left: { label: `dp[${updatedIndex}] before`, value: prevValue },
      right: { label: `dp[${updatedIndex}] after`, value: dp[updatedIndex] },
      op: improved ? ">" : "==",
      verdict: improved ? "Smaller after the update, so the cut count improved." : "Unchanged, so the earlier cut count stays.",
    };
  }
  return null;
}

function makeFrame({
  activeLine,
  phase,
  explanation,
  message,
  mid = null,
  expansionType = null,
  l = null,
  r = null,
  comparing = null,
  palindromeSpan = null,
  isMatch = null,
  updatedIndex = null,
  prevValue = null,
  improved = false,
  dp,
  bestPartitions,
  s,
  minCuts = null,
  relatedLines = [activeLine],
}) {
  return {
    activeLine,
    phase,
    explanation,
    message,
    s,
    n: s.length,
    mid,
    expansionType,
    l,
    r,
    comparing: comparing ? { ...comparing } : null,
    palindromeSpan: palindromeSpan ? [...palindromeSpan] : null,
    isMatch,
    updatedIndex,
    prevValue,
    improved,
    dp: [...dp],
    partitions: bestPartitions.map((p) => [...p]),
    currentPartition:
      r !== null && r >= 0 && r < s.length ? [...bestPartitions[r]] : null,
    minCuts,
    relatedLines: [...relatedLines],
    why: whyFor({ phase, mid, expansionType, l, r, comparing, prevValue, updatedIndex, dp, improved, minCuts, s, palindromeSpan }),
    compare: compareForFrame({ phase, comparing, prevValue, updatedIndex, dp, improved }),
  };
}

export function buildMinCutStory(input) {
  const s = parseMinCutInput(input);
  const n = s.length;

  const dp = Array.from({ length: n }, (_, i) => i);
  const bestPartitions = Array.from({ length: n }, (_, i) =>
    s.slice(0, i + 1).split("")
  );
  const frames = [];

  // Frame 1: Init dp array
  frames.push(
    makeFrame({
      activeLine: 3,
      phase: "init",
      dp,
      bestPartitions,
      s,
      message: `Initialized dp = [${dp.join(", ")}]. Worst case cuts: each single character is a separate partition.`,
      explanation: `Prefix s[0..i] has at most i cuts when each individual letter is a palindrome of length 1. dp is initialized to [${dp.join(", ")}].`,
    })
  );

  for (let mid = 0; mid < n; mid++) {
    // Frame: Mid selection
    frames.push(
      makeFrame({
        activeLine: 4,
        phase: "loop",
        mid,
        dp,
        bestPartitions,
        s,
        message: `Center mid = ${mid} ('${s[mid]}'): expanding outward for palindromes.`,
        explanation: `Exploring all palindromes centered at or adjacent to index ${mid} ('${s[mid]}').`,
      })
    );

    // ── Odd-length palindromes ──────────────────────────────────────────
    let l = mid;
    let r = mid;

    frames.push(
      makeFrame({
        activeLine: 6,
        phase: "loop",
        mid,
        expansionType: "odd",
        l,
        r,
        dp,
        bestPartitions,
        s,
        message: `Odd-length expansion: center s[${mid}] = '${s[mid]}' (l = ${l}, r = ${r}).`,
        explanation: `Odd-length palindromes expand symmetrically from a single center character at index ${mid}.`,
      })
    );

    while (l >= 0 && r < n) {
      const match = s[l] === s[r];

      // Comparison check frame
      frames.push(
        makeFrame({
          activeLine: 7,
          phase: "check",
          mid,
          expansionType: "odd",
          l,
          r,
          isMatch: match,
          comparing: {
            l,
            r,
            leftChar: s[l],
            rightChar: s[r],
            match,
          },
          palindromeSpan: match ? [l, r] : null,
          dp,
          bestPartitions,
          s,
          message: match
            ? `s[${l}] ('${s[l]}') == s[${r}] ('${s[r]}'): "${s.slice(l, r + 1)}" is a palindrome!`
            : `s[${l}] ('${s[l]}') ≠ s[${r}] ('${s[r]}'): Mismatch! Odd expansion from mid = ${mid} stops.`,
          explanation: match
            ? `Characters at left pointer l = ${l} ('${s[l]}') and right pointer r = ${r} ('${s[r]}') match. Substring s[${l}..${r}] ("${s.slice(l, r + 1)}") is a palindrome.`
            : `Mismatch between s[${l}] ('${s[l]}') and s[${r}] ('${s[r]}'). Substring s[${l}..${r}] is not symmetric, so odd expansion terminates.`,
        })
      );

      if (!match) {
        break;
      }

      // Match found -> DP update frame
      const prevVal = dp[r];
      const newVal = l === 0 ? 0 : Math.min(dp[r], dp[l - 1] + 1);
      const improved = newVal < prevVal;
      dp[r] = newVal;

      if (l === 0) {
        bestPartitions[r] = [s.slice(0, r + 1)];
      } else if (
        improved ||
        bestPartitions[r].length > bestPartitions[l - 1].length + 1
      ) {
        bestPartitions[r] = [...bestPartitions[l - 1], s.slice(l, r + 1)];
      }

      frames.push(
        makeFrame({
          activeLine: 8,
          phase: "dp",
          mid,
          expansionType: "odd",
          l,
          r,
          isMatch: true,
          palindromeSpan: [l, r],
          updatedIndex: r,
          prevValue: prevVal,
          improved,
          dp,
          bestPartitions,
          s,
          message:
            l === 0
              ? `Prefix s[0..${r}] "${s.slice(0, r + 1)}" is a complete palindrome → dp[${r}] = 0.`
              : `Palindrome suffix s[${l}..${r}] "${s.slice(l, r + 1)}": dp[${r}] = min(dp[${r}], dp[${l - 1}] + 1) = min(${prevVal}, ${dp[l - 1]} + 1) = ${newVal}${improved ? ` (improved from ${prevVal}!)` : " (no change)"}.`,
          explanation:
            l === 0
              ? `Since l == 0, the entire prefix s[0..${r}] is a palindrome. It requires 0 cuts: dp[${r}] = 0.`
              : `Optimal partition of prefix s[0..${l - 1}] requires ${dp[l - 1]} cuts. Adding 1 cut before palindrome suffix s[${l}..${r}] gives ${dp[l - 1] + 1} cuts. dp[${r}] becomes min(${prevVal}, ${dp[l - 1] + 1}) = ${newVal}.`,
        })
      );

      // Expansion step
      l -= 1;
      r += 1;

      frames.push(
        makeFrame({
          activeLine: 9,
          phase: "loop",
          mid,
          expansionType: "odd",
          l,
          r,
          palindromeSpan: [l + 1, r - 1],
          dp,
          bestPartitions,
          s,
          message:
            l >= 0 && r < n
              ? `Widen odd wings: l = ${l}, r = ${r}.`
              : `Reached boundary (l = ${l}, r = ${r}). Odd expansion finishes.`,
          explanation:
            l >= 0 && r < n
              ? `Expanding pointers outward: decrement l to ${l} and increment r to ${r} to check the next outer pair.`
              : `One or both pointers moved outside string bounds (0 <= ${l} and ${r} < ${n}). Odd expansion ends for mid = ${mid}.`,
        })
      );
    }

    // ── Even-length palindromes ─────────────────────────────────────────
    l = mid;
    r = mid + 1;

    frames.push(
      makeFrame({
        activeLine: 11,
        phase: "loop",
        mid,
        expansionType: "even",
        l,
        r,
        dp,
        bestPartitions,
        s,
        message:
          r < n
            ? `Even-length expansion: center between s[${mid}] ('${s[mid]}') and s[${mid + 1}] ('${s[mid + 1]}') (l = ${l}, r = ${r}).`
            : `Even-length expansion: right index r = ${r} is beyond string end. No even palindromes.`,
        explanation:
          r < n
            ? `Even-length palindromes mirror across the seam between s[${mid}] and s[${mid + 1}]. Initializing l = ${mid}, r = ${mid + 1}.`
            : `Right pointer r = ${r} exceeds string length ${n}. Even expansion skipped for mid = ${mid}.`,
      })
    );

    while (l >= 0 && r < n) {
      const match = s[l] === s[r];

      frames.push(
        makeFrame({
          activeLine: 12,
          phase: "check",
          mid,
          expansionType: "even",
          l,
          r,
          isMatch: match,
          comparing: {
            l,
            r,
            leftChar: s[l],
            rightChar: s[r],
            match,
          },
          palindromeSpan: match ? [l, r] : null,
          dp,
          bestPartitions,
          s,
          message: match
            ? `s[${l}] ('${s[l]}') == s[${r}] ('${s[r]}'): "${s.slice(l, r + 1)}" is an even palindrome!`
            : `s[${l}] ('${s[l]}') ≠ s[${r}] ('${s[r]}'): Mismatch! Even expansion from mid = ${mid} stops.`,
          explanation: match
            ? `Characters at left pointer l = ${l} ('${s[l]}') and right pointer r = ${r} ('${s[r]}') match. Substring s[${l}..${r}] ("${s.slice(l, r + 1)}") is an even palindrome.`
            : `Mismatch between s[${l}] ('${s[l]}') and s[${r}] ('${s[r]}'). Substring s[${l}..${r}] is not symmetric, so even expansion terminates.`,
        })
      );

      if (!match) {
        break;
      }

      const prevVal = dp[r];
      const newVal = l === 0 ? 0 : Math.min(dp[r], dp[l - 1] + 1);
      const improved = newVal < prevVal;
      dp[r] = newVal;

      if (l === 0) {
        bestPartitions[r] = [s.slice(0, r + 1)];
      } else if (
        improved ||
        bestPartitions[r].length > bestPartitions[l - 1].length + 1
      ) {
        bestPartitions[r] = [...bestPartitions[l - 1], s.slice(l, r + 1)];
      }

      frames.push(
        makeFrame({
          activeLine: 13,
          phase: "dp",
          mid,
          expansionType: "even",
          l,
          r,
          isMatch: true,
          palindromeSpan: [l, r],
          updatedIndex: r,
          prevValue: prevVal,
          improved,
          dp,
          bestPartitions,
          s,
          message:
            l === 0
              ? `Prefix s[0..${r}] "${s.slice(0, r + 1)}" is an even palindrome → dp[${r}] = 0.`
              : `Palindrome suffix s[${l}..${r}] "${s.slice(l, r + 1)}": dp[${r}] = min(dp[${r}], dp[${l - 1}] + 1) = min(${prevVal}, ${dp[l - 1]} + 1) = ${newVal}${improved ? ` (improved from ${prevVal}!)` : " (no change)"}.`,
          explanation:
            l === 0
              ? `Entire prefix s[0..${r}] is an even palindrome. It requires 0 cuts: dp[${r}] = 0.`
              : `Prefix s[0..${l - 1}] requires ${dp[l - 1]} cuts. With 1 cut before palindrome suffix s[${l}..${r}], total is ${dp[l - 1] + 1} cuts. dp[${r}] becomes min(${prevVal}, ${dp[l - 1]} + 1) = ${newVal}.`,
        })
      );

      l -= 1;
      r += 1;

      frames.push(
        makeFrame({
          activeLine: 14,
          phase: "loop",
          mid,
          expansionType: "even",
          l,
          r,
          palindromeSpan: [l + 1, r - 1],
          dp,
          bestPartitions,
          s,
          message:
            l >= 0 && r < n
              ? `Widen even wings: l = ${l}, r = ${r}.`
              : `Reached boundary (l = ${l}, r = ${r}). Even expansion finishes.`,
          explanation:
            l >= 0 && r < n
              ? `Expanding even pointers outward: decrement l to ${l} and increment r to ${r}.`
              : `Pointer went out of bounds (0 <= ${l} and ${r} < ${n}). Even expansion ends for mid = ${mid}.`,
        })
      );
    }
  }

  const minCuts = n > 0 ? dp[n - 1] : 0;
  frames.push(
    makeFrame({
      activeLine: 15,
      phase: "done",
      dp,
      bestPartitions,
      s,
      minCuts,
      message: `Complete! Minimum cuts for "${s}" is ${minCuts} (partition: ${bestPartitions[n - 1]?.join(" | ")}).`,
      explanation: `All centers processed. dp[${n - 1}] holds the global minimum: ${minCuts} cuts required to partition "${s}" into palindromes.`,
    })
  );

  return {
    s,
    minCuts,
    frames,
  };
}

const MAX_LEN = 40
const withMessages = frames => frames.map(frame => ({ ...frame, message: frame.message ?? frame.explanation ?? "" }))

// Accepts {"s": "..."} JSON or raw lowercase text.
export function parseInput(text) {
  if (typeof text !== "string") throw new Error('Input must be an object with a string field "s".')
  const trimmed = text.trim()
  let s = trimmed
  if (trimmed.startsWith("{") || trimmed.startsWith('"')) {
    let data
    try { data = JSON.parse(trimmed) } catch { throw new Error('Input must be JSON, e.g. {"s": "aab"}.') }
    if (!data || typeof data !== "object" || typeof data.s !== "string") throw new Error('Input must be an object with a string field "s".')
    s = data.s
  }
  if (s.length < 1 || s.length > MAX_LEN) throw new Error(`Use between 1 and ${MAX_LEN} characters for this trace.`)
  if (!/^[a-z]+$/.test(s)) throw new Error("Use lowercase English letters only.")
  return { s }
}

// The scene's story builder runs unchanged; its frames carry phase, activeLine and message.
export function buildTrace(input) {
  const story = buildMinCutStory(input.s)
  return { ...story, input, result: story.minCuts, frames: withMessages(story.frames) }
}

export const code = CODE.map((text, index) => ({ line: index + 1, text }))

export const python = `def min_cut(s):
    n = len(s)
    is_pal = [[False] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            is_pal[i][j] = s[i] == s[j] and (j - i < 2 or is_pal[i + 1][j - 1])
    cuts = [0] * n
    for i in range(n):
        if is_pal[0][i]:
            cuts[i] = 0
        else:
            cuts[i] = min(cuts[j - 1] + 1 for j in range(1, i + 1) if is_pal[j][i])
    return cuts[n - 1]
`

// Python playback: pseudocode activeLine -> Python line doing the same step.
export const pythonLineMap = { 3: 7, 4: 4, 6: 6, 7: 6, 8: 12, 9: 6, 11: 6, 12: 6, 13: 12, 14: 6, 15: 13 }
