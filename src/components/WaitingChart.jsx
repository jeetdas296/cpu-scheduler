import { BarChart,Bar,XAxis,YAxis,Tooltip } from "recharts";

function WaitingChart({data}){

return(

<div className="card p-3 mt-4">

<h4>Waiting Time Comparison</h4>

<BarChart width={700} height={250} data={data}>

<XAxis dataKey="id"/>

<YAxis/>

<Tooltip/>

<Bar dataKey="wt"/>

</BarChart>

</div>

);

}

export default WaitingChart;