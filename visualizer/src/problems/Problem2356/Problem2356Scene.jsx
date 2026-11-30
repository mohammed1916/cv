export default function Problem2356Scene({ run, step }) {
  return <>
    <table aria-label="Teacher groups">
      <thead><tr><th>teacher_id</th><th>Distinct subjects</th><th>cnt</th></tr></thead>
      <tbody>{step.groups.map(g => <tr key={g.teacher}>
        <td>{g.teacher}</td><td>{g.subjects.join(', ')}</td><td>{g.subjects.length}</td>
      </tr>)}</tbody>
    </table>
    <p aria-label="Current row">{step.row >= 0 ? `Row ${step.row + 1}: ${run.input.Teacher[step.row].join(', ')}` : 'All rows grouped'}</p>
  </>
}
