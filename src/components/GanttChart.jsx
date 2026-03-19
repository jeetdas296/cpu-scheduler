import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
CartesianGrid
} from "recharts";

function GanttChart({data}){

const chartData = data.map(p=>({
process:p.name,
duration:p.end-p.start
}));

return(

<div className="card p-3 mt-4">

<h4>CPU Execution Timeline</h4>

<BarChart width={700} height={250} data={chartData}>

<CartesianGrid strokeDasharray="3 3" />

<XAxis dataKey="process"/>

<YAxis/>

<Tooltip/>

<Bar dataKey="duration"/>

</BarChart>

</div>

);

}

export default GanttChart;