function priority(processes){

let time = 0;
let ready = [...processes];
let completed = [];
let gantt = [];

while(ready.length){

let available = ready.filter(p=>p.arrival <= time);

if(available.length===0){
time++;
continue;
}

available.sort((a,b)=>a.priority-b.priority);

let current = available[0];

ready = ready.filter(p=>p.id !== current.id);

let start = time;
let completion = time + current.burst;

let tat = completion - current.arrival;
let wt = tat - current.burst;

completed.push({
...current,
completion,
tat,
wt
});

gantt.push({
name:current.id,
start,
end:completion
});

time = completion;

}

return {table:completed,gantt};

}

export default priority;