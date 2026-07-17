import React, { useEffect, useState } from "react";

import {

PieChart,
Pie,
Cell,

BarChart,
Bar,

LineChart,
Line,

XAxis,
YAxis,
Tooltip,
CartesianGrid,
Legend,
ResponsiveContainer

} from "recharts";

import axios from "axios";

function Analytics(){

const [analytics,setAnalytics]=useState(null);

useEffect(()=>{

load();

},[]);

const load=async()=>{

const res=await axios.get(

"http://localhost:5000/analytics"

);

setAnalytics(res.data);

};

if(!analytics)

return <h2>Loading Analytics...</h2>;

return(

<div>

<h1>Hospital Analytics Dashboard</h1>

<div style={{display:"flex",gap:"30px"}}>

<div style={{width:"50%",height:350}}>

<ResponsiveContainer>

<PieChart>

<Pie

data={analytics.disease_distribution}

dataKey="value"

nameKey="name"

outerRadius={120}

label

>

{

analytics.disease_distribution.map((entry,index)=>(

<Cell key={index}/>

))

}

</Pie>

<Tooltip/>

<Legend/>

</PieChart>

</ResponsiveContainer>

</div>

<div style={{width:"50%",height:350}}>

<ResponsiveContainer>

<BarChart

data={analytics.appointments}

>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="status"/>

<YAxis/>

<Tooltip/>

<Legend/>

<Bar

dataKey="count"

/>

</BarChart>

</ResponsiveContainer>

</div>

</div>

<br/>

<div style={{height:400}}>

<ResponsiveContainer>

<LineChart

data={analytics.monthly_predictions}

>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Legend/>

<Line

type="monotone"

dataKey="count"

/>

</LineChart>

</ResponsiveContainer>

</div>

</div>

);

}

export default Analytics;