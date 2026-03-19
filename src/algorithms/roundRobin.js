function roundRobin(processes, quantum) {

  let time = 0;
  let gantt = [];
  let table = [];

  // Clone processes and add remaining time
  let proc = processes.map(p => ({
    ...p,
    remaining: p.burst,
    added: false
  }));

  let queue = [];

  while (true) {

    // Add newly arrived processes
    proc.forEach(p => {
      if (p.arrival <= time && !p.added) {
        queue.push(p);
        p.added = true;
      }
    });

    if (queue.length === 0) {

      // Check if all finished
      const done = proc.every(p => p.remaining === 0);
      if (done) break;

      time++;
      continue;
    }

    const current = queue.shift();

    const execTime = Math.min(current.remaining, quantum);

    gantt.push({
      name: current.id,
      start: time,
      end: time + execTime
    });

    time += execTime;
    current.remaining -= execTime;

    // Add newly arrived processes during execution
    proc.forEach(p => {
      if (p.arrival <= time && !p.added) {
        queue.push(p);
        p.added = true;
      }
    });

    if (current.remaining > 0) {
      queue.push(current);
    } else {

      const completion = time;
      const tat = completion - current.arrival;
      const wt = tat - current.burst;

      table.push({
        id: current.id,
        arrival: current.arrival,
        burst: current.burst,
        completion,
        tat,
        wt
      });

    }

  }

  return { table, gantt };

}

export default roundRobin;