// Custom trace for problem 615. Parsing, code listing and Python reference come from the shared definition.
import { definitions } from '../families/collectionStories/definitionGroups/relationalTransformsBatch.js';

const base = definitions[615];
export const phases = base.phases;
export const code = base.code;
export const python = base.python;
export const parseInput = text => base.parse(text);

const STAGES = { aggregate: 3, compare: 4 };

function recorder(init) {
  const frames = [];
  const emit = (message, state = {}, phase = 'inspect') => {
    const { activeLine, ...rest } = state;
    frames.push(structuredClone({
      sequence: [], index: -1, metrics: {}, ...init, ...rest, message, phase,
      activeLine: activeLine ?? STAGES[rest.codeStage] ?? { start: 1, inspect: 3, update: 4 }[phase],
    }));
  };
  return { frames, emit };
}

function finish(frames, result, extra = {}) {
  frames.push(structuredClone({
    ...frames.at(-1), ...extra, phase: 'done', codeStage: 'return', activeLine: 5,
    message: `Return ${JSON.stringify(result)}. ${base.goal}`, result,
  }));
}

const RES = ['pay_month', 'department_id', 'comparison'];
export function buildTrace(input) {
  const { salary, employee } = input;
  const src = (activeRow) => ({ label: 'Salary', columns: ['id', 'employee_id', 'amount', 'pay_date'], rows: salary, ...(activeRow === undefined ? {} : { activeRow }) });
  const dept = new Map(employee.map(r => [r.employee_id, r.department_id]));
  const { frames, emit } = recorder({ sourceRecords: src(), additionalSourceRecords: [{ label: 'Employee', columns: ['employee_id', 'department_id'], rows: employee }] });
  emit(base.goal, {}, 'start');
  const company = new Map(), groups = new Map();
  const months = [...new Set(salary.map(r => r.pay_date.slice(0, 7)))].sort();
  const depts = [...new Set(salary.map(r => dept.get(r.employee_id)))].sort((a, b) => a - b);
  const cellText = (g) => (g ? `${g.sum}/${g.count}` : '·');
  const gridLabel = 'Department sum / payments (rows = departments, columns = months)';
  const sumGrid = () => depts.map(d => months.map(m => cellText(groups.get(`${m}:${d}`))));
  for (let i = 0; i < salary.length; i++) {
    const row = salary[i], month = row.pay_date.slice(0, 7), d = dept.get(row.employee_id), key = `${month}:${d}`;
    if (!company.has(month)) company.set(month, [0, 0]);
    if (!groups.has(key)) groups.set(key, { month, department: d, sum: 0, count: 0 });
    company.get(month)[0] += row.amount; company.get(month)[1]++;
    const g = groups.get(key); g.sum += row.amount; g.count++;
    emit(`Payment ${row.id} of ${row.amount} joins department ${d} and the company total for ${month}. Both aggregates grow together.`, {
      sourceRecords: src(i), matrix: sumGrid(), matrixLabel: gridLabel, cell: [depts.indexOf(d), months.indexOf(month)],
      table: [...company].map(([m, [s, c]]) => [m, s, c]), tableHeaders: ['Month', 'Company sum', 'Company payments'], tableCaption: 'Company-wide monthly aggregates',
      codeStage: 'aggregate', metrics: { month, department: d, amount: row.amount },
    }, 'update');
  }
  const answer = [], cmpGrid = depts.map(() => months.map(() => '·'));
  for (const g of groups.values()) {
    const [cs, cc] = company.get(g.month), left = g.sum * cc, right = cs * g.count;
    const comparison = left > right ? 'higher' : left < right ? 'lower' : 'same';
    answer.push({ pay_month: g.month, department_id: g.department, comparison });
    cmpGrid[depts.indexOf(g.department)][months.indexOf(g.month)] = comparison;
    emit(`Department ${g.department}, ${g.month}: compare ${g.sum}x${cc} = ${left} with ${cs}x${g.count} = ${right}. The cross products avoid rounding and respect unequal group sizes.`, {
      sourceRecords: src(), matrix: sumGrid(), matrixLabel: gridLabel, cell: [depts.indexOf(g.department), months.indexOf(g.month)],
      outputMatrix: cmpGrid.map(r => [...r]), outputMatrixLabel: 'Comparison with the company average of the same month', outputCell: [depts.indexOf(g.department), months.indexOf(g.month)],
      table: [['Department sum x company count', left], ['Company sum x department count', right], ['Verdict', comparison]], tableHeaders: ['Cross product', 'Value'],
      resultRecords: { label: 'Result', columns: RES, rows: [...answer] },
      codeStage: 'compare', metrics: { month: g.month, department: g.department, departmentAverage: g.sum / g.count, companyAverage: cs / cc, comparison },
    }, 'update');
  }
  finish(frames, answer, { resultRecords: { label: 'Result', columns: RES, rows: answer } });
  return { input, result: answer, frames };
}
