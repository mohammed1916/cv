import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './guided-dark-tokens.css';
import './TemplateStage.css';
import { useProblemLinks, hasSolutionCode, problemLink, problemPath } from './problemLinks';
import { loadProblemData } from '../../problemData/loadProblemData';
// The steps file is about 6.7 MB. It loads on first use, not at startup, so the dev server's dependency scan stays fast.
let solutionStepsPromise = null;
function loadSolutionSteps() {
  // Served from public/ and fetched when a template section opens, so the 6.7 MB file never enters the module graph.
  solutionStepsPromise ??= fetch('/generated/solution-steps.json').then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); });
  return solutionStepsPromise;
}
function useSolutionSteps() {
  const [table, setTable] = useState(null);
  useEffect(() => {
    let live = true;
    loadSolutionSteps().then(t => { if (live) setTable(t); });
    return () => { live = false; };
  }, []);
  return table;
}
import { useComparisons } from '../../problemData/comparisons';
import { ALL_PROBLEMS } from '../../data/problemRoutes';
import { useLearningModules } from '../../data/learningModules';
import { usePrerequisitesEnabled } from '../../config/featureFlags.js';
import PatternPicker from './PatternPicker';

// The learning map popup: the same topic list (icons and counts) as the catalogue sidebar. Topics of this problem are
// active; each count is how many of this problem and its similar problems sit under that topic.
// Shown only while the Prerequisites switch is on; the taxonomy loads on first use.
function PrerequisiteMap(props) {
  const enabled = usePrerequisitesEnabled();
  const { modules: lm, error, retry } = useLearningModules(enabled);
  if (!enabled) return null;
  if (!lm) return error
    ? <button type="button" className="b75-more" onClick={retry}>Learning map failed to load. Retry</button>
    : <p className="b75-more">Loading learning map…</p>;
  return <PrerequisiteMapView {...props} lm={lm} />;
}

function PrerequisiteMapView({ problemNumber, similar = [], lm }) {
  const { taxonomy: { conceptPath, CONCEPT_BY_ID } } = lm;
  const topicsOf = number => new Set((lm.graph.getLearningIndex(ALL_PROBLEMS).byProblem[String(number)]?.directConcepts ?? []).map(id => conceptPath(id)[0]));
  const mine = problemNumber !== undefined ? topicsOf(problemNumber) : new Set();
  const problems = [problemNumber, ...similar].filter(number => number !== undefined);
  const allTopics = new Set(problems.flatMap(number => [...topicsOf(number)]));
  const topics = [...allTopics].map(id => ({ id, title: CONCEPT_BY_ID[id]?.title ?? id, count: problems.filter(number => topicsOf(number).has(id)).length }));
  const names = [...mine].map(id => CONCEPT_BY_ID[id]?.title).filter(Boolean);
  return <figure className="prereq-pos prereq-pos--large" aria-label="Learning map">
    <figcaption>
      {names.length ? <>This problem: <strong>{names.join(', ')}</strong></> : 'This problem is not placed in the learning map yet.'}
    </figcaption>
    <div className="b75">
      <PatternPicker ariaLabel="Learning map topics" label="Learning map" topics={topics} selected={mine} />
    </div>
  </figure>;
}

// Button that opens the learning map in a popup, the same way the diff opens.
function LearningMapButton({ problemNumber, similar }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = event => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return <>
    <button type="button" className="learning-map-btn" onClick={() => setOpen(true)}>Learning map</button>
    {open && createPortal(<div className="template-diff-overlay" onMouseDown={event => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div className="template-diff-pop" role="dialog" aria-modal="true" aria-label="Learning map">
        <div className="template-diff-pop__head">
          <strong>Where this problem sits in the learning map</strong>
          <button type="button" className="ui-close" aria-label="Close the learning map" onClick={() => setOpen(false)}>×</button>
        </div>
        <PrerequisiteMap problemNumber={problemNumber} similar={similar} large />
      </div>
    </div>, document.body)}
  </>;
}

const RELATION_LABEL = { variation_of: 'Variant', similar_to: 'Similar problem', prerequisite_for: 'Prerequisite' };


// The comparison choice shared by every template scene, so the selected problem stays selected as you move between them.
const CompareContext = createContext(null);
export function TemplateCompareProvider({ children }) {
  const [compare, setCompare] = useState(null); // { number, title }
  // Last known screen position of each problem button, so the same button can glide from its old place to its new one.
  const positions = useRef(new Map());
  const value = useMemo(() => ({ compare, setCompare, positions }), [compare]);
  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}
function useCompare() {
  return useContext(CompareContext) ?? { compare: null, setCompare: () => {}, positions: { current: new Map() } };
}

// One problem button, shared by the Similar scene and the Template scene (a shared-element transition).
// On mount it starts where its previous copy was (FLIP: First, Last, Invert, Play) and glides to its place.
function ProblemButton({ number, title, selected, disabled, onClick, compact = false }) {
  const { positions } = useCompare();
  const ref = useRef(null);
  // Runs on mount only: a re-render must not replay the glide from a stale position.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const now = el.getBoundingClientRect();
    const before = positions.current.get(number);
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (before && !reduce) {
      const dx = before.left - now.left, dy = before.top - now.top;
      if (dx || dy) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    positions.current.set(number, now);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <button ref={ref} type="button" className={`problem-btn${compact ? ' problem-btn--compact' : ''}`} aria-pressed={selected} disabled={disabled}
    title={title} onClick={onClick} data-problem={number}>
    <span className="problem-btn__no">{number}</span>
    <span className="problem-btn__title">{title}</span>
  </button>;
}

const indentOf = text => text.length - text.trimStart().length;

// Steps from the build script (scripts/extract-solution-steps.py) for one problem's approach, or null.
export function generatedSteps(number, approach = 'main', table = null) {
  if (number === undefined || number === null || !table) return null;
  return table[String(number)]?.[approach] ?? null;
}

// What a generated step is matched by: the same kind of statement doing the same operation.
export function canonicalKey(step) {
  if (step.role === 'pass') return `pass:${step.over}`;
  if (step.role === 'update') return `update:${step.op}`;
  return step.role;
}

// Gives each box the generated step at the same position (top-level, then nested). Falls back to the text roles
// when the counts do not line up, so a mismatch never pairs the wrong statements.
export function attachSteps(blocks, steps) {
  if (!steps) return blocks;
  const boxes = blocks.filter(block => block.role !== 'signature');
  if (boxes.length !== steps.length) return blocks;
  boxes.forEach((block, i) => {
    const step = steps[i];
    block.step = step;
    block.canonical = canonicalKey(step);
    if (step.role === 'pass') block.pass = { over: step.over, style: step.style };
    if (block.children && step.children) attachSteps(block.children, step.children);
  });
  return blocks;
}

// What a loop header does: the sequence it passes over, and how it reaches each item (by index, by index and value, or by value).
export function passOf(header) {
  const indexed = header.match(/\bin\s+range\(\s*len\((\w+)\)\s*\)/);
  if (indexed) return { over: indexed[1], style: 'index' };
  const enumerated = header.match(/\bin\s+enumerate\((\w+)\)/);
  if (enumerated) return { over: enumerated[1], style: 'index and value' };
  const byValue = header.match(/\bin\s+(\w+)\s*:/);
  if (byValue) return { over: byValue[1], style: 'value' };
  return null;
}
const STYLE_TEXT = { index: 'by index', 'index and value': 'by index and value', value: 'by value' };

// Splits a solution into boxes: each top-level statement of the function body with the lines under it.
// The function name is shown as `main`, so the boxes compare steps rather than names.
// The role of a step, so steps are compared by what they do rather than by their wording.
export const ROLE_LABEL = { signature: 'Signature', initialization: 'Initialization', loop: 'Loop', update: 'Update', return: 'Return', recursion: 'Recursion', statement: 'Other step' };
function roleOf(title, lines, fnName, seenLoop) {
  if (/^(for|while)\b/.test(title)) return 'loop';
  if (/^return\b/.test(title)) return 'return';
  if (fnName && new RegExp(`\\b${fnName}\\(`).test(lines.map(line => line.text).join('\n'))) return 'recursion';
  if (/^[A-Za-z_][\w\[\]., ]*\s*(=|\+=|-=|\*=|\/=)[^=]/.test(title)) return seenLoop ? 'update' : 'initialization';
  return 'statement';
}

export function codeBlocks(code) {
  const lines = code.split('\n').map((text, i) => ({ no: i + 1, text }));
  const def = lines.findIndex(line => /^\s*def\s/.test(line.text));
  const fnName = def >= 0 ? (lines[def].text.match(/def\s+(\w+)/)?.[1] ?? null) : null;
  const blocks = [];
  if (def >= 0) {
    blocks.push({ key: 'signature', role: 'signature', title: 'Signature', textKey: 'signature', lines: [{ no: def + 1, text: lines[def].text.replace(/def\s+\w+/, 'def main') }] });
  }
  return [...blocks, ...statementBlocks(lines.slice(def + 1), fnName, false)];
}

// The statements of one body. A loop keeps its own body as children, so nested loops and updates get their own boxes.
function statementBlocks(body, fnName, inLoop) {
  const first = body.find(line => line.text.trim() && !line.text.trim().startsWith('#'));
  const base = first ? indentOf(first.text) : 0;
  const out = [];
  let current = null;
  for (const line of body) {
    if (!line.text.trim() || indentOf(line.text) > base) {
      if (current) current.lines.push(line);
      continue;
    }
    const title = line.text.trim();
    current = { title, lines: [line] };
    out.push(current);
  }
  let seenLoop = inLoop;
  for (const block of out) {
    block.role = roleOf(block.title, block.lines, fnName, seenLoop);
    if (block.role === 'loop') seenLoop = true;
    block.key = block.role === 'statement' ? `statement:${block.title}` : block.role;
    block.textKey = block.lines.map(line => line.text.trim()).join('\n');
    if (block.role === 'loop') {
      block.children = statementBlocks(block.lines.slice(1), fnName, true);
      block.pass = passOf(block.title);
    }
  }
  return out;
}

// Matches boxes between two solutions by their first line. Unmatched boxes stay one-sided, and a removed box
// followed by an added box is shown as one changed pair.
export function pairBlocks(a, b) {
  // Two steps match when their text is identical, or when they have the same role (a loop with a loop, an update with an update).
  const same = (x, y) => {
    if (x.canonical && y.canonical) return x.canonical === y.canonical;
    return x.textKey === y.textKey || (x.role === y.role && x.role !== 'statement');
  };
  const n = a.length, m = b.length;
  const t = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i -= 1) for (let j = m - 1; j >= 0; j -= 1) {
    t[i][j] = same(a[i], b[j]) ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  }
  const rows = [];
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && same(a[i], b[j])) { rows.push({ kind: 'same', left: a[i], right: b[j] }); i += 1; j += 1; }
    else if (i < n && (j >= m || t[i + 1][j] >= t[i][j + 1])) { rows.push({ kind: 'only-left', left: a[i] }); i += 1; }
    else { rows.push({ kind: 'only-right', right: b[j] }); j += 1; }
  }
  // A removed step followed by an added step is shown as one changed pair.
  const paired = [];
  for (let k = 0; k < rows.length; k += 1) {
    const dels = [], adds = [];
    while (k < rows.length && rows[k].kind === 'only-left') dels.push(rows[k++]);
    while (k < rows.length && rows[k].kind === 'only-right') adds.push(rows[k++]);
    if (dels.length || adds.length) {
      const count = Math.max(dels.length, adds.length);
      for (let x = 0; x < count; x += 1) {
        if (dels[x] && adds[x]) paired.push({ kind: 'changed', left: dels[x].left, right: adds[x].right });
        else if (dels[x]) paired.push(dels[x]);
        else paired.push(adds[x]);
      }
      k -= 1;
    } else paired.push(rows[k]);
  }
  // Steps that exist on one side only are grouped: a run of two or more becomes one collapsible group.
  const out = [];
  for (let k = 0; k < paired.length; k += 1) {
    const kind = paired[k].kind;
    if (kind !== 'only-left' && kind !== 'only-right') { out.push(paired[k]); continue; }
    const run = [];
    while (k < paired.length && paired[k].kind === kind) run.push(paired[k++]);
    k -= 1;
    if (run.length > 1) out.push({ kind: 'group', side: kind === 'only-left' ? 'left' : 'right', items: run });
    else out.push(run[0]);
  }
  return out;
}

// Line diff inside one box. Only tokens that differ are marked; unchanged text stays neutral.
export function tokenDiff(a, b) {
  const tokenize = text => text.match(/\w+|\s+|[^\w\s]/g) ?? [];
  const x = tokenize(a), y = tokenize(b);
  const n = x.length, m = y.length;
  const t = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i -= 1) for (let j = m - 1; j >= 0; j -= 1) {
    t[i][j] = x[i] === y[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  }
  const left = [], right = [];
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && x[i] === y[j]) { left.push({ text: x[i], changed: false }); right.push({ text: y[j], changed: false }); i += 1; j += 1; }
    else if (i < n && (j >= m || t[i + 1][j] >= t[i][j + 1])) { left.push({ text: x[i], changed: true }); i += 1; }
    else { right.push({ text: y[j], changed: true }); j += 1; }
  }
  return { left, right };
}

function Segments({ segments, side }) {
  return segments.map((seg, k) => seg.changed
    ? <mark key={k} className={`tpl-tok tpl-tok--${side}`}>{seg.text}</mark>
    : <span key={k}>{seg.text}</span>);
}

// One box: the two versions of a step, line by line. A line that exists only on one side has an empty line opposite it.
function BlockBox({ row, defaultOpen, openKey }) {
  if (row.kind === 'group') {
    const side = row.side === 'left' ? 'This problem' : 'The compared problem';
    return <details key={openKey} className="tpl-box tpl-box--group">
      <summary><span className="tpl-box__label">Only in {side.toLowerCase()}</span><code>{row.items.length} steps</code></summary>
      <div className="tpl-nested">
        {row.items.map((item, k) => <BlockBox key={`${openKey}-${k}`} openKey={`${openKey}-${k}`} row={item} defaultOpen={false} />)}
      </div>
    </details>;
  }
  const left = row.left ?? null;
  const right = row.right ?? null;
  const both = left && right;
  const isLoop = Boolean((left ?? right).role === 'loop');
  // A loop's own lines are its header; its body is shown as nested boxes.
  const leftLines = left ? (isLoop ? left.lines.slice(0, 1) : left.lines) : [];
  const rightLines = right ? (isLoop ? right.lines.slice(0, 1) : right.lines) : [];
  const count = Math.max(leftLines.length, rightLines.length);
  const text = block => block.lines.map(line => line.text).join('\n');
  const role = (left ?? right).role;
  // A return is the same step on both sides; only the value it returns can be named differently.
  const returnOnly = both && role === 'return';
  const differs = both && !returnOnly && (left.title !== right.title || (!isLoop && text(left) !== text(right)));
  const kind = !both ? row.kind : differs ? 'changed' : 'same';
  let label = !both ? (left ? 'Only in this problem' : 'Only in the compared problem') : differs ? `${ROLE_LABEL[role]} · changed` : `${ROLE_LABEL[role]} · same`;
  if (returnOnly && left.title !== right.title) label = `Return · same step, different value (${left.title.replace(/^return\s*/, '')} → ${right.title.replace(/^return\s*/, '')})`;
  if (both && isLoop && left.pass && right.pass) {
    const sameOver = left.pass.over === right.pass.over;
    const how = left.pass.style === right.pass.style ? STYLE_TEXT[left.pass.style] : `${STYLE_TEXT[left.pass.style]} → ${STYLE_TEXT[right.pass.style]}`;
    label = sameOver ? `Forward pass over ${left.pass.over} · ${how}` : `Forward pass · ${left.pass.over} → ${right.pass.over}`;
  }
  const nested = isLoop ? (both
    ? pairBlocks(left.children ?? [], right.children ?? [])
    : (left ? (left.children ?? []).map(block => ({ kind: 'only-left', left: block })) : (right.children ?? []).map(block => ({ kind: 'only-right', right: block })))) : [];
  return <details key={openKey} className={`tpl-box tpl-box--${kind}`} open={defaultOpen}>
    <summary><span className="tpl-box__label">{label}</span>{both && differs
      ? <code>{left.title}  →  {right.title}</code>
      : <code>{(left ?? right).title}</code>}</summary>
    <table className="tpl-box__table"><tbody>
      {Array.from({ length: count }, (_, k) => {
        const l = leftLines[k], r = rightLines[k];
        const paired = kind === 'changed' && l && r && l.text !== r.text;
        const tok = paired ? tokenDiff(l.text, r.text) : null;
        const cls = !l ? 'tpl-row--empty-left' : !r ? 'tpl-row--empty-right' : paired ? 'tpl-row--changed' : '';
        return <tr key={k} className={cls}>
          <td className="tpl-no">{l?.no ?? ''}</td>
          <td className="tpl-code"><code>{tok ? <Segments segments={tok.left} side="old" /> : (l?.text ?? '') || ' '}</code></td>
          <td className="tpl-no">{r?.no ?? ''}</td>
          <td className="tpl-code"><code>{tok ? <Segments segments={tok.right} side="new" /> : (r?.text ?? '') || ' '}</code></td>
        </tr>;
      })}
    </tbody></table>
    {nested.length > 0 && <div className="tpl-nested">
      {nested.map((item, k) => <BlockBox key={`${openKey}-${k}`} openKey={`${openKey}-${k}`} row={item} defaultOpen={defaultOpen} />)}
    </div>}
  </details>;
}

// One row of the comparison as two side-by-side panes: this problem on the left, the compared problem on the right.
// Each pane has its own heading, and the row has one change label. A loop's body is nested below both panes.
function PairRow({ row, defaultOpen, openKey }) {
  if (row.kind === 'group') {
    const side = row.side === 'left' ? 'this problem' : 'the compared problem';
    return <details key={openKey} className="tpl-pair tpl-pair--group" open={defaultOpen}>
      <summary><span className="tpl-pair__label">Only in {side}</span><code>{row.items.length} steps</code></summary>
      {row.items.map((item, k) => <PairRow key={k} openKey={`${openKey}-${k}`} row={item} defaultOpen={defaultOpen} />)}
    </details>;
  }
  const left = row.left ?? null;
  const right = row.right ?? null;
  const block = left ?? right;
  const both = Boolean(left && right);
  const isLoop = block.role === 'loop';
  const text = b => b.lines.map(line => line.text).join('\n');
  const returnOnly = both && block.role === 'return';
  const differs = both && !returnOnly && (left.title !== right.title || (!isLoop && text(left) !== text(right)));
  const tone = !both ? (left ? 'only-left' : 'only-right') : differs ? 'changed' : 'same';
  let label = !both
    ? `${ROLE_LABEL[block.role]} · only in ${left ? 'this problem' : 'the compared problem'}`
    : differs ? `${ROLE_LABEL[block.role]} · changed` : `${ROLE_LABEL[block.role]} · same`;
  if (returnOnly) label = left.title === right.title ? 'Return · same step' : 'Return · same step, different value';
  if (both && isLoop && left.pass && right.pass) {
    label = left.pass.over === right.pass.over ? `Forward pass over ${left.pass.over}` : `Forward pass · ${left.pass.over} → ${right.pass.over}`;
  }
  const leftLines = left ? (isLoop ? left.lines.slice(0, 1) : left.lines) : [];
  const rightLines = right ? (isLoop ? right.lines.slice(0, 1) : right.lines) : [];
  const nested = isLoop ? (both
    ? pairBlocks(left.children ?? [], right.children ?? [])
    : (left ? (left.children ?? []).map(child => ({ kind: 'only-left', left: child })) : (right.children ?? []).map(child => ({ kind: 'only-right', right: child })))) : [];
  // One pane: its own heading (the step's title) and its lines. Changed lines show the differing words only.
  const pane = (side, block, lines, otherLines) => {
    if (!block) return <div className="tpl-pane tpl-pane--empty">No matching step</div>;
    return <div className={`tpl-pane tpl-pane--${side}`}>
      <div className="tpl-pane__head"><strong>{block.title}</strong></div>
      <table className="tpl-box__table"><tbody>
        {lines.map((line, k) => {
          const other = otherLines[k];
          const tok = differs && other && line.text !== other.text
            ? (side === 'left' ? tokenDiff(line.text, other.text).left : tokenDiff(other.text, line.text).right)
            : null;
          return <tr key={k}>
            <td className="tpl-no">{line.no}</td>
            <td className="tpl-code"><code>{tok ? <Segments segments={tok} side={side === 'left' ? 'old' : 'new'} /> : (line.text || ' ')}</code></td>
          </tr>;
        })}
      </tbody></table>
    </div>;
  };
  return <details key={openKey} className={`tpl-pair tpl-pair--${tone}`} open={defaultOpen}>
    <summary><span className="tpl-pair__label">{label}</span></summary>
    <div className="tpl-pair__panes">
      {pane('left', left, leftLines, rightLines)}
      {pane('right', right, rightLines, leftLines)}
    </div>
    {nested.length > 0 && <div className="tpl-pair__nested">
      {nested.map((item, k) => <PairRow key={k} openKey={`${openKey}-${k}`} row={item} defaultOpen={defaultOpen} />)}
    </div>}
  </details>;
}

// Template scene: this problem beside the selected similar problem, boxed by step. Choose a problem on the right.
const SECTION_TITLE = { signature: 'Signature', setup: 'Setup & bounds', forward: 'Forward pass', update: 'Candidate update', return: 'Return', other: 'Other steps' };
// Which comparison section a row belongs to, from the role of its box (a loop is the forward pass).
function sectionOf(row) {
  const block = row.left ?? row.right;
  if (!block) return 'other';
  if (block.role === 'signature') return 'signature';
  if (block.pass || block.role === 'loop') return 'forward';
  if (block.role === 'update') return 'update';
  if (block.role === 'return') return 'return';
  if (block.role === 'initialization') return 'setup';
  return 'other';
}

function TemplateScene({ template, ownCode, approaches, problemNumber, activeApproachId }) {
  const comparisons = useComparisons();
  const links = useProblemLinks();
  const { compare, setCompare } = useCompare();
  // This problem's approaches (main and alternatives) are each compared with the similar problem.
  const options = approaches?.length ? approaches : [{ id: 'main', label: 'Main approach', code: ownCode }];
  // The lesson's approach ('alt-main' and 'alt-<id>' map to 'main' and '<id>'). The dropdown in this comparison can override
  // it locally; the override applies to this comparison only.
  const lessonId = activeApproachId ? activeApproachId.replace(/^alt-/, '') : options[0].id;
  const [localId, setLocalId] = useState(null);
  const approachId = localId ?? lessonId;
  const chosen = options.find(option => option.id === approachId) ?? options[0];
  const ownSource = chosen.code ?? '';
  const stepTable = useSolutionSteps();
  const ownSteps = generatedSteps(problemNumber, chosen.id, stepTable);
  const [expand, setExpand] = useState({ version: 0, open: true });
  // The compared problem's code comes from its static data file, fetched when a comparison is chosen.
  const [otherCode, setOtherCode] = useState({ number: null, code: null });
  useEffect(() => {
    if (!compare) return undefined;
    let live = true;
    loadProblemData(compare.number).then(data => { if (live) setOtherCode({ number: compare.number, code: data.python ?? null }); });
    return () => { live = false; };
  }, [compare]);
  const other = compare && otherCode.number === compare.number ? otherCode.code : null;
  const comparison = compare && problemNumber !== undefined ? comparisons?.[`${problemNumber}-${compare.number}`] : null;
  const rows = useMemo(() => {
    const own = attachSteps(codeBlocks(ownSource), ownSteps);
    if (!other) return own.map(block => ({ kind: 'same', left: block, right: null }));
    const theirs = attachSteps(codeBlocks(other), generatedSteps(compare.number, 'main', stepTable));
    return pairBlocks(own, theirs);
  }, [ownSource, ownSteps, other, compare, stepTable]);
  const similar = template.similarProblems ?? [];
  const matched = other ? rows.filter(row => row.kind === 'same' || row.kind === 'changed').length : 0;
  const total = other ? rows.filter(row => row.kind !== 'group').length : 0;
  const share = total ? matched / total : 0;
  // Boxes are grouped under the comparison's sections (setup, forward pass, update, return) in reading order.
  const groups = [];
  rows.forEach((row, i) => {
    const id = sectionOf(row);
    const last = groups[groups.length - 1];
    if (last && last.id === id) last.rows.push({ row, i });
    else groups.push({ id, rows: [{ row, i }] });
  });
  return <div className="tpl-scene">
    <div className="tpl-scene__main">
      <div className="tpl-scene__toolbar">
        {compare
          ? <span>Comparing this problem with <strong>{compare.number}</strong> {compare.title}</span>
          : <span>Choose a similar problem on the right to compare.</span>}
        <span className="tpl-scene__toolbar-buttons">
          <button type="button" onClick={() => setExpand(v => ({ version: v.version + 1, open: true }))}>Expand all</button>
          <button type="button" onClick={() => setExpand(v => ({ version: v.version + 1, open: false }))}>Collapse all</button>
        </span>
      </div>
      {other && <p className="tpl-scene__similarity">{share >= 0.5
        ? `Similar: ${matched} of ${total} steps have a counterpart in the compared solution.`
        : `Not similar enough to compare step by step: only ${matched} of ${total} steps have a counterpart.`}</p>}
      <div className="tpl-compare">
      <div className="tpl-scene__head" role="group" aria-label="Columns">
        <div className="tpl-scene__col">
          <span className="tpl-scene__eyebrow">Current problem</span>
          <select className="tpl-scene__select" value={chosen.id} aria-label="Approach" onChange={event => setLocalId(event.target.value)}>
            {options.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
          </select>
          {localId === null || localId === lessonId ? null : <span className="tpl-scene__tag">Active local approach</span>}
        </div>
        <span className="tpl-scene__vs" aria-hidden="true">VS</span>
        <div className="tpl-scene__col">
          <span className="tpl-scene__eyebrow">Compare with similar problem</span>
          {compare
            ? <div className="tpl-scene__pick">
                <strong>{compare.number} {compare.title}</strong>
                {other && <span className="tpl-scene__relation">{RELATION_LABEL[similar.find(item => item.number === compare.number)?.relation] ?? 'Similar problem'}</span>}
                {pairSummary(comparisons, problemNumber, compare.number) && <span className="tpl-scene__summary">{pairSummary(comparisons, problemNumber, compare.number)}</span>}
                {problemLink(links, compare.number) && <a className="template-stage__open" href={problemPath(problemLink(links, compare.number).slug)}>Open ↗</a>}
              </div>
            : <small>Select a similar problem on the right to compare.</small>}
        </div>
      </div>
      {groups.map(group => {
        const status = comparison?.sections.find(item => item.id === group.id);
        const first = group.rows[0].row;
        const block = first.left ?? first.right;
        const heading = group.id === 'return' && block ? block.title : SECTION_TITLE[group.id];
        return <section key={`${group.id}-${group.rows[0].i}`} className="tpl-scene__group" data-section={group.id} data-status={status?.status}>
          <header className="tpl-scene__group-head"><strong>{heading}</strong>{status && <span className="tpl-scene__section-tag">{status.tag}</span>}</header>
          {group.rows.map(({ row, i }) => <PairRow key={`${expand.version}-${i}`} openKey={`${expand.version}-${i}`} row={row}
            defaultOpen={expand.open} />)}
        </section>;
      })}
      </div>
    </div>
    <aside className="tpl-scene__panel" aria-label="Similar problems">
    <h4 className="tpl-scene__panel-head">Similar Problems</h4>
    <nav className="tpl-scene__index" aria-label="Similar problems">
      {similar.map(item => {
        const own = problemLink(links, item.number);
        const title = own?.title || item.title;
        const selected = compare?.number === item.number;
        const hasCode = hasSolutionCode(links, item.number);
        const pick = () => setCompare(selected ? null : { number: item.number, title });
        const summary = pairSummary(comparisons, problemNumber, item.number);
        return <div key={item.number} className={`tpl-card${selected ? ' tpl-card--active' : ''}`}>
          <ProblemButton number={item.number} title={title} selected={selected} disabled={!hasCode} compact onClick={pick} />
          {selected && <span className="tpl-scene__active">Active Comparison ✓</span>}
          {summary && <small className="tpl-card__summary">{summary}</small>}
          <div className="tpl-card__foot">
            <small>{RELATION_LABEL[item.relation] ?? 'Similar problem'}</small>
            {!selected && hasCode && <button type="button" className="tpl-card__compare" onClick={pick}>Compare</button>}
            {own && <a className="template-stage__open" href={problemPath(own.slug)} aria-label={`Open problem ${item.number}`} title="Open this problem">Open ↗</a>}
          </div>
        </div>;
      })}
    </nav>
    </aside>
  </div>;
}

// Similar scene: the list of similar problems and what each shares with this one; Compare chooses the comparison.
// Similar problems as a table: breadcrumb, relation filter, Learning map, and one row per problem.
// Selecting a problem's name sets the Compare choice used by the Template scene; Open goes to its page.
const FILTERS = [
  { id: 'all', label: 'All', match: () => true },
  { id: 'variation_of', label: 'Variant', match: item => item.relation === 'variation_of' },
  { id: 'similar_to', label: 'Similar', match: item => item.relation === 'similar_to' },
];

function SimilarScene({ template, problemNumber }) {
  const links = useProblemLinks();
  const { compare, setCompare } = useCompare();
  const [filter, setFilter] = useState('all');
  const items = template.similarProblems ?? [];
  const shown = items.filter(FILTERS.find(f => f.id === filter).match);
  const prerequisitesOn = usePrerequisitesEnabled();
  const { modules: lm } = useLearningModules(prerequisitesOn);
  const trail = useMemo(() => {
    const fallback = [template.category, template.pattern, template.templateName].filter(Boolean);
    if (!lm) return fallback;
    const concept = lm.graph.getLearningIndex(ALL_PROBLEMS).byProblem[String(problemNumber)]?.directConcepts?.[0];
    if (!concept) return fallback;
    return lm.taxonomy.conceptPath(concept).map(id => lm.taxonomy.CONCEPT_BY_ID[id]?.title ?? id);
  }, [problemNumber, template, lm]);
  return <div className="template-stage__similar-scene" data-section="similar">
    <div className="template-stage__table-head">
      <nav className="template-stage__crumbs" aria-label="Topic breadcrumb">
        {trail.map((part, i) => <span key={i}>{i > 0 && <span aria-hidden="true"> › </span>}{part}</span>)}
      </nav>
      <div className="template-stage__table-controls">
        <div className="template-stage__filters" role="group" aria-label="Filter by relation">
          {FILTERS.map(f => {
            const count = items.filter(f.match).length;
            return <button key={f.id} type="button" className="template-stage__filter" aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}>{f.label} ({count})</button>;
          })}
        </div>
        <LearningMapButton problemNumber={problemNumber} similar={items.map(item => item.number)} />
      </div>
    </div>
    <table className="template-stage__table">
      <thead><tr><th>#</th><th>Problem</th><th>Key idea</th><th>Relation</th><th>Action</th></tr></thead>
      <tbody>
        {shown.map(item => {
          const own = problemLink(links, item.number);
          const title = own?.title || item.title;
          const hasCode = hasSolutionCode(links, item.number);
          const selected = compare?.number === item.number;
          return <tr key={item.number} data-selected={selected} data-relation={item.relation}>
            <td className="template-stage__num">{item.number}</td>
            <td>
              <ProblemButton number={item.number} title={title} selected={selected} disabled={!hasCode}
                onClick={() => setCompare(selected ? null : { number: item.number, title })} />
              {!own && <small className="template-stage__missing">Not built in the visualizer yet.</small>}
            </td>
            <td className="template-stage__idea">{item.pattern}</td>
            <td>{item.relation && <span className="template-stage__relation" data-relation={item.relation}>{RELATION_LABEL[item.relation] ?? item.relation}</span>}</td>
            <td>{own && <a className="template-stage__open" href={problemPath(own.slug)} aria-label={`Open problem ${item.number}`}>Open ↗</a>}</td>
          </tr>;
        })}
      </tbody>
    </table>
  </div>;
}

// The pair's summary for a similar card: how many sections change between this problem and that one (from the comparison data).
function pairSummary(comparisons, problemNumber, number) {
  const pair = comparisons?.[`${problemNumber}-${number}`];
  if (!pair) return null;
  const changed = pair.sections.filter(item => item.status !== 'shared').length;
  return changed ? `${changed} of ${pair.sections.length} sections change` : 'Same steps';
}

// Patterns: what changes in meaning for the chosen similar problem (from the same comparison as the Template stage),
// then the template's general patterns. Without a choice, only the general patterns are shown.
function PatternsScene({ template, problemNumber }) {
  const comparisons = useComparisons();
  const { compare } = useCompare();
  const comparison = compare && problemNumber !== undefined ? comparisons?.[`${problemNumber}-${compare.number}`] : null;
  // Visual only: one tile per section (changed sections are highlighted) and one tile per shared pattern.
  return <div className="template-stage__patterns-scene" data-compare={compare?.number ?? ''}>
    {comparison && <div className="template-stage__pattern-tiles" data-view="changes" aria-label="Sections that change">
      {comparison.sections.map(item => <span key={item.id} className="template-stage__pattern-tile" data-section={item.id} data-status={item.status === 'shared' ? 'shared' : 'changed'} title={item.title}>{item.title}</span>)}
    </div>}
    <div className="template-stage__pattern-tiles" data-view="shared" aria-label="Shared patterns">
      {(template.patterns ?? []).map(item => <span key={item.name} className="template-stage__pattern-group">
        <span className="template-stage__pattern-tile" data-status="shared" title={item.text ?? item.name}>{item.name}</span>
        {(item.subpatterns ?? []).map(sub => <span key={sub.name} className="template-stage__pattern-sub" title={sub.text ?? sub.name}>{sub.name}</span>)}
      </span>)}
    </div>
    {template.mastery?.length > 0 && <ol className="template-stage__mastery" aria-label="Mastery progression">
      {template.mastery.map((step, i) => <li key={step.name} className="template-stage__mastery-step" title={step.text}>
        <span className="template-stage__mastery-level">{i + 1}</span>{step.name}
      </li>)}
    </ol>}
  </div>;
}

// One section of the template, shown as its own guided stage. Patterns describes what the changes mean.
export default function TemplateStage({ template, section, approach, activeApproachId, ownCode, approaches, problemNumber }) {
  if (!template) return null;
  return <div className="template-stage" data-section={section}>
    <nav className="template-stage__path" aria-label="Template hierarchy">
      {[template.category, template.pattern, template.templateName].filter(Boolean).map((part, i) => <span key={i}>{i > 0 && <span aria-hidden="true"> → </span>}{part}</span>)}
    </nav>
    {approach && <p className="template-stage__approach">Approach: <strong>{approach.label ?? approach.id}</strong></p>}
    {section === 'similar' && <SimilarScene template={template} problemNumber={problemNumber} />}
    {section === 'code' && <TemplateScene template={template} ownCode={ownCode} approaches={approaches} problemNumber={problemNumber} activeApproachId={activeApproachId} />}
    {section === 'patterns' && <PatternsScene template={template} problemNumber={problemNumber} />}
  </div>;
}
