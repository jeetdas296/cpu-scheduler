import '../styles/gantt.css';

function Chart({ data }) {

  if (!data || data.length === 0) return null;

  return (
    <div className="gantt-container">

      <h4 className="mb-3">Gantt Chart</h4>

      <div className="gantt-row">

        {data.map((p, i) => (
          <div
            key={i}
            className="gantt-block"
            style={{ flex: p.end - p.start }}
          >
            {p.name}
          </div>
        ))}

      </div>

      <div className="gantt-time">

        {data.map((p, i) => (
          <span key={i}>{p.start}</span>
        ))}

        <span>{data[data.length - 1].end}</span>

      </div>

    </div>
  );
}

export default Chart;