const fcfs = (processes) => {

  const proc = [...processes].sort((a,b)=>a.arrival-b.arrival);

  let time = 0;
  const table = [];
  const gantt = [];

  proc.forEach(p => {

    if(time < p.arrival) time = p.arrival;

    const start = time;
    const completion = start + p.burst;

    const tat = completion - p.arrival;
    const wt = tat - p.burst;

    table.push({
      id: p.id,
      arrival: p.arrival,
      burst: p.burst,
      completion,
      tat,
      wt
    });

    gantt.push({
      name: p.id,
      start,
      end: completion
    });

    time = completion;

  });

  return { table, gantt };

};

export default fcfs;