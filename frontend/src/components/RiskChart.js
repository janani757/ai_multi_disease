import React from "react";

import {

PieChart,

Pie,

Cell,

Tooltip,

ResponsiveContainer

}

from "recharts";



function RiskChart({risk}){

const data=[

{

name:"High",

value:risk.high

},

{

name:"Medium",

value:risk.medium

},

{

name:"Low",

value:risk.low

}

];



return(

<div style={{height:300}}>

<ResponsiveContainer>

<PieChart>

<Pie

data={data}

dataKey="value"

nameKey="name"

outerRadius={90}

/>

<Tooltip/>

</PieChart>

</ResponsiveContainer>

</div>

);

}

export default RiskChart;