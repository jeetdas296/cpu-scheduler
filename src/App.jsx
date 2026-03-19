import { useState } from "react";
import ProcessInput from "./components/ProcessInput";
import ResultTable from "./components/ResultTable";
import GanttChart from "./components/GanttChart";
import fcfs from "./algorithms/fcfs";
import sjf from "./algorithms/sjf";
import roundRobin from "./algorithms/roundRobin";
import priority from "./algorithms/priority";
import Chart from "./components/Chart";
import './App.css'
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function App() {

  const [result, setResult] = useState(null);
  const [view, setView] = useState("fcfs");

  const runFCFS = (processes) => {
    const output = fcfs(processes);
    setResult(output);
  };

  const runSJF = (processes)=>{
setResult(sjf(processes));
};

const runRR = (processes,q)=>{
setResult(roundRobin(processes,q));
};

const runPriority = (processes)=>{
setResult(priority(processes));
};

const runRandomAlgorithm = (processes, quantum) => {

  const algorithms = ["fcfs","sjf","rr","priority"];

  const selected =
    algorithms[Math.floor(Math.random()*algorithms.length)];

  if(selected === "fcfs"){
    setResult(fcfs(processes));
    alert("Random Algorithm Selected: FCFS");
  }

  else if(selected === "sjf"){
    setResult(sjf(processes));
    alert("Random Algorithm Selected: SJF");
  }

  else if(selected === "rr"){
    setResult(roundRobin(processes, quantum));
    alert("Random Algorithm Selected: Round Robin");
  }

  else{
    setResult(priority(processes));
    alert("Random Algorithm Selected: Priority");
  }

};
  const exportPDF = async () => {

    const element = document.getElementById("pdf-content");

    const canvas = await html2canvas(element);

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pageWidth = pdf.internal.pageSize.getWidth();

    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 10, imgWidth, imgHeight);

    pdf.save("cpu-scheduling-results.pdf");

  };
  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        CPU Scheduling Simulator
      </h2>

      <div className="card p-2">
      <nav className="nav mainbox">
      <ul className="nav nav-tabs card-header-tabs">
      <li className="nav-item">
        <button className={`nav-link ${view==="fcfs" ? "active" : ""}`}
        onClick={()=> setView("fcfs")}>
        FCFS
        </button>
        </li>
         <li className="nav-item">

        <button className={`nav-link ${view==="SJF" ? "active" : ""}`}
        onClick={()=> setView("SJF")}>
        SJF
        </button>
        </li>

         <li className="nav-item">

        <button className={`nav-link ${view==="rr" ? "active" : ""}`}
        onClick={()=> setView("rr")}>
        Round Robin
        </button>

        </li>

        <li className="nav-item">
       <button className={`nav-link ${view==="Pri" ? "active" : ""}`}
        onClick={()=> setView("Pri")}>
        Priority
        </button>
        </li>
        </ul>
      </nav> 
      <ProcessInput runFCFS={runFCFS} runSJF={runSJF} runRR={runRR} runPriority={runPriority} view={view} runRandom={runRandomAlgorithm}/>
      </div>
      {result && (
        <>
        <div class="d-grid gap-2 d-md-flex justify-content-md-end">
        <button
          className="btn btn-success mt-3"
          onClick={exportPDF}
          >
          Export PDF
          </button>
        </div>
        <div id="pdf-content">
          <h3 className="text-center mb-3">
          CPU Scheduling Simulation Result
          </h3>
          <ResultTable data={result.table} />
          <Chart data={result.gantt}/>
          <GanttChart data={result.gantt}/>
        </div>
        </>
      )}

    </div>
  );
}

export default App;