import React from "react";

import {

Bar

} from "react-chartjs-2";

export default function FeatureImportance({

data

}){

if(!data)return null;

const chart={

labels:data.map(

x=>x.feature

),

datasets:[{

label:"SHAP Importance",

data:data.map(

x=>x.importance

)

}]

};

return(

<div>

<h2>

Feature Importance

</h2>

<Bar data={chart}/>

</div>

);

}