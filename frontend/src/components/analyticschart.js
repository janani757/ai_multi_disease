import React from "react";

import {

BarChart,

Bar,

XAxis,

YAxis,

Tooltip,

CartesianGrid,

ResponsiveContainer

}

from "recharts";


function AnalyticsChart({data}){

const chart=[

{

name:"Diabetes",

value:data.diabetes

},

{

name:"Cardio",

value:data.cardio

},

{

name:"Kidney",

value:data.kidney

}

];



return(

<div style={{height:300}}>

<ResponsiveContainer>

<BarChart data={chart}>

<CartesianGrid/>

<XAxis dataKey="name"/>

<YAxis/>

<Tooltip/>

<Bar dataKey="value"/>

</BarChart>

</ResponsiveContainer>

</div>

);

}

export default AnalyticsChart;