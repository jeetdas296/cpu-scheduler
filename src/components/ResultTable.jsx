function ResultTable({ data }) {

  const avgTAT =
    data.reduce((sum, p) => sum + p.tat, 0) / data.length;

  const avgWT =
    data.reduce((sum, p) => sum + p.wt, 0) / data.length;

  return (

    <div className="card mt-4 p-3">

      <h4 className="mb-3">Result Table</h4>

      <table className="table table-bordered text-center">

        <thead className="table-dark">
          <tr>
            <th>Process</th>
            <th>Arrival</th>
            <th>Burst</th>
            <th>Completion</th>
            <th>Turnaround</th>
            <th>Waiting</th>
          </tr>
        </thead>

        <tbody>

          {data.map((p, index) => (
            <tr key={index}>
              <td>{p.id}</td>
              <td>{p.arrival}</td>
              <td>{p.burst}</td>
              <td>{p.completion}</td>
              <td>{p.tat}</td>
              <td>{p.wt}</td>
            </tr>
          ))}

        </tbody>

      </table>

      <div className="mt-3">

        <h5>
          Average Turnaround Time :
          <span className="text-primary">
            {" "} {avgTAT.toFixed(2)}
          </span>
        </h5>

        <h5>
          Average Waiting Time :
          <span className="text-danger">
            {" "} {avgWT.toFixed(2)}
          </span>
        </h5>

      </div>

    </div>

  );

}

export default ResultTable;