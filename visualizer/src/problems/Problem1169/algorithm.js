export const phases = [
  { id: "setup", label: "Setup", description: "Start with an empty set of flagged transactions." },
  { id: "scan", label: "Scan", description: "Visit each transaction in order." },
  { id: "check", label: "Amount", description: "Flag transactions whose amount is over 1000." },
  { id: "compare", label: "Compare", description: "Look for a same-name transaction in another city within 60 minutes." },
  { id: "done", label: "Result", description: "Return the flagged transactions." },
];

const PYTHON_LINES = [
  "def invalidTransactions(transactions):",
  "    parsed = []",
  "    for t in transactions:",
  '        name, time, amount, city = t.split(",")',
  "        parsed.append((name, int(time), int(amount), city))",
  "    invalid = set()",
  "    for i, (name, time, amount, city) in enumerate(parsed):",
  "        if amount > 1000:",
  "            invalid.add(i)",
  "        for j, (name2, time2, _, city2) in enumerate(parsed):",
  "            if j != i and name == name2 and city != city2 and abs(time - time2) <= 60:",
  "                invalid.add(i)",
  "                break",
  "    return [transactions[i] for i in sorted(invalid)]",
];

const CODE_LINES = [
  "function invalidTransactions(transactions) {",
  "  const invalid = new Set(), parsed = transactions.map(t => t.split(','))",
  "  for (let i = 0; i < parsed.length; i++) {",
  "    if (Number(parsed[i][2]) > 1000) { invalid.add(i); continue }",
  "    for (let j = 0; j < parsed.length; j++) {",
  "      if (j !== i && sameName && otherCity && within60) { invalid.add(i); break }",
  "    }",
  "  }",
  "  return transactions.filter((_, i) => invalid.has(i))",
  "}",
];

const MAX_TRANSACTIONS = 50;
const NAME_PATTERN = /^[a-z]{1,10}$/;

export const python = PYTHON_LINES.join("\n");
export const code = CODE_LINES.map((text, index) => ({ line: index + 1, text }));


export function parseInput(text) {
  let obj;
  try {
    obj = typeof text === "string" ? JSON.parse(text) : text;
  } catch {
    throw new Error("Input must be a JSON object such as {\"transactions\": [\"alice,20,800,mtv\"]}");
  }
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) throw new Error("Input must be a JSON object with a transactions key");
  const { transactions } = obj;
  if (!Array.isArray(transactions)) throw new Error("transactions must be an array of strings");
  if (transactions.length < 1 || transactions.length > MAX_TRANSACTIONS) {
    throw new Error(`transactions must contain between 1 and ${MAX_TRANSACTIONS} entries for this visualization`);
  }
  const parsed = transactions.map((entry, index) => {
    if (typeof entry !== "string") throw new Error(`transactions[${index}] must be a string`);
    const parts = entry.split(",");
    if (parts.length !== 4) throw new Error(`transactions[${index}] must look like name,time,amount,city`);
    const [name, time, amount, city] = parts;
    if (!NAME_PATTERN.test(name)) throw new Error(`transactions[${index}] name must be 1-10 lowercase letters`);
    if (!NAME_PATTERN.test(city)) throw new Error(`transactions[${index}] city must be 1-10 lowercase letters`);
    if (!/^\d+$/.test(time) || Number(time) > 1000) throw new Error(`transactions[${index}] time must be an integer from 0 to 1000`);
    if (!/^\d+$/.test(amount)) throw new Error(`transactions[${index}] amount must be a non-negative integer`);
    return { name, time: Number(time), amount: Number(amount), city };
  });
  return { transactions, parsed };
}

export function buildTrace(input) {
  const { transactions, parsed } = input.parsed ? input : parseInput(input);
  const n = parsed.length;
  const flagged = new Set();
  const frames = [];
  const snap = (phase, activeLine, message, { pythonLine, why = "", compare = null, ...extra } = {}) => frames.push({
    phase, activeLine, message, pythonLine, why, compare,
    snapshot: { i: -1, j: -1, matched: false, flagged: [...flagged].sort((a, b) => a - b), ...extra },
  });

  snap("setup", 2, "Start with no flagged transactions.", { pythonLine: 6, why: "We do this step and repeat it until every transaction has been checked. Nothing is flagged yet, so the set starts empty." });
  for (let i = 0; i < n; i++) {
    const a = parsed[i];
    snap("scan", 3, `Check transaction ${i}: ${transactions[i]}.`, { i, pythonLine: 7, why: `The outer loop moves to transaction ${i}: ${a.name} in ${a.city} at time ${a.time} for ${a.amount}. Its amount is checked first.` });
    if (a.amount > 1000) {
      flagged.add(i);
      snap("check", 4, `Amount ${a.amount} is over 1000, so transaction ${i} is flagged.`, { i, pythonLine: 9, why: `The amount ${a.amount} is over 1000, so transaction ${i} is invalid on its own. The continue skips the pair search for it.`, compare: { left: { label: "Amount", value: a.amount }, right: { label: "Limit", value: 1000 }, op: ">", verdict: "Over the limit, so it is flagged." } });
      continue;
    }
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      const b = parsed[j];
      const gap = Math.abs(a.time - b.time);
      const matched = a.name === b.name && a.city !== b.city && gap <= 60;
      const sameNameOtherCity = a.name === b.name && a.city !== b.city;
      let why;
      if (matched) why = `${a.name} also appears in ${b.city} while transaction ${i} is in ${a.city}, ${gap} minutes apart. That is within 60, so transaction ${i} is flagged.`;
      else if (sameNameOtherCity) why = `Transaction ${j} is ${a.name} in another city, but ${gap} minutes apart is over 60, so it does not flag ${i}.`;
      else if (a.name !== b.name) why = `Transaction ${j} is ${b.name}, not ${a.name}, so it cannot conflict with ${i}.`;
      else why = `Transaction ${j} is in the same city, ${a.city}, so it cannot conflict with ${i}.`;
      const compare = sameNameOtherCity ? { left: { label: "Time gap (minutes)", value: gap }, right: { label: "Limit (minutes)", value: 60 }, op: gap <= 60 ? "<=" : ">", verdict: gap <= 60 ? "Within the window, so it is a conflict." : "Too far apart, so no conflict." } : null;
      snap("compare", 6, matched
        ? `Transaction ${j} is ${a.name} in ${b.city} ${gap} minutes away: flag ${i}.`
        : `Transaction ${j} does not conflict with ${i}.`, { i, j, matched, pythonLine: matched ? 12 : 11, why, compare });
      if (matched) {
        flagged.add(i);
        snap("compare", 6, `Transaction ${i} is flagged, so the inner loop breaks and checks no more partners.`, { i, j, matched, pythonLine: 13, why: `The inner loop stops here because transaction ${i} is already flagged. Checking more partners cannot change the answer, so the loop moves on.` });
        break;
      }
    }
  }
  const result = transactions.filter((_, index) => flagged.has(index));
  snap("done", 7, `Return ${result.length} possibly invalid transaction(s).`, { result, pythonLine: 14, why: `The outer loop stops here because all ${n} transactions have been checked. ${result.length} transaction(s) are flagged and returned in input order.` });
  return { input: transactions, result, frames };
}
