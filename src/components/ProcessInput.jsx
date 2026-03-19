import { useState } from "react";
import { MdDelete } from "react-icons/md";

function ProcessInput({ runFCFS, runSJF, runRR, runPriority, view, runRandom}) {

  const [processes, setProcesses] = useState([
    { id: "P1", arrival: "", burst: "", priority: "" }
  ]);

  const [quantum, setQuantum] = useState("");

  
  const validateInputs = () => {

  for(let i = 0; i < processes.length; i++){

    const p = processes[i];

    if(p.arrival === "" || p.arrival === null){
      alert(`Arrival Time missing for ${p.id}`);
      return false;
    }

    if(p.burst === "" || p.burst === null){
      alert(`Burst Time missing for ${p.id}`);
      return false;
    }

    if(view === "Pri" && (p.priority === "" || p.priority === null)){
      alert(`Priority missing for ${p.id}`);
      return false;
    }

  }

  if(view === "rr" && (quantum === "" || quantum <= 0)){
    alert("Please enter valid Time Quantum");
    return false;
  }

  return true;
};

  let Btn;

  if(view === "fcfs"){
    Btn = <button className="btn btn-primary me-2" onClick={()=> { if(validateInputs()){ runFCFS(processes) }}}> FCFS </button>
  }
  else if(view === "SJF"){
    Btn = <button className="btn btn-success me-2" onClick={()=> { if(validateInputs()){ runSJF(processes) }}}> SJF </button>
  }
  else if(view === "rr"){
    Btn = <button className="btn btn-warning me-2" onClick={()=> { if(validateInputs()){ runRR(processes,quantum) }}}> Round Robin </button>
  }
  else if(view === "Pri"){
    Btn = <button className="btn btn-danger" onClick={()=>{ if(validateInputs()){ runPriority(processes) }}}> Priority </button>
  }

  const handleChange = (index, field, value) => {
    const updated = [...processes];
    updated[index][field] = Number(value);
    setProcesses(updated);
  };

  const addProcess = () => {
    setProcesses([
      ...processes,
      { id:`P${processes.length+1}`, arrival:'', burst:'', priority:'' }
    ]);
  };

  const deleteProcess = (index) => {
  const updated = processes.filter((_, i) => i !== index);

  // prevent empty list
  if(updated.length === 0){
    alert("At least one process is required");
    return;
  }

  // reassign process IDs
  const reIndexed = updated.map((p,i)=>({
    ...p,
    id:`P${i+1}`
  }));

  setProcesses(reIndexed);
};

  const generateRandomProcesses = () => {

  const count = Math.floor(Math.random() * 4) + 3; 

  const random = [];

  for(let i = 0; i < count; i++){

    random.push({
      id:`P${i+1}`,
      arrival: Math.floor(Math.random()*6),
      burst: Math.floor(Math.random()*8)+1,
      priority: Math.floor(Math.random()*5)+1
    });

  }

  setProcesses(random);

};

  return (

    <div className="mb-2" style={{padding:"15px"}}>

      <h4>Process Input</h4>

      {processes.map((p,index)=>(
  <div className="row mb-2 align-items-center" key={index}>

    <div className="col">{p.id}</div>

    <div className="col">
      <input
        type="number"
        className="form-control"
        placeholder="Arrival"
        value={p.arrival}
        onChange={(e)=>handleChange(index,"arrival",e.target.value)}
      />
    </div>

    <div className="col">
      <input
        type="number"
        className="form-control"
        placeholder="Burst"
        value={p.burst}
        onChange={(e)=>handleChange(index,"burst",e.target.value)}
      />
    </div>

    {view === "Pri" && (
      <div className="col">
        <input
          type="number"
          className="form-control"
          placeholder="Priority"
          value={p.priority}
          onChange={(e)=>handleChange(index,"priority",e.target.value)}
        />
      </div>
    )}

    <div className="col-auto">
      <button
        className="btn btn-danger btn-sm"
        onClick={()=>deleteProcess(index)}
      >
        <MdDelete className="btndel"/>
      </button>
    </div>

  </div>
))}

      
      <div className="mt-2">
      <button className="btn btn-secondary mt-2 btnprocess" onClick={addProcess}>
        Add Process
      </button>
      {"/"}
      <button
        className="btn btn-info mt-2 btnprocess"
        onClick={generateRandomProcesses}
        >
        Generate Random Processes
      </button>
      </div>

      {view === "rr" && <div className="mt-3">

        <input
        type="number"
        className="form-control w-25"
        placeholder="Time Quantum"
        onChange={(e)=>setQuantum(Number(e.target.value))}
        />

        </div>}

      <div className="mt-3">
        {Btn} {"/ "}
        
        <button className="btn btn-dark ms-2" onClick={()=>runRandom(processes, quantum)} >
          Random Algorithm
          </button>
      </div>

    </div>
  );
}

export default ProcessInput;