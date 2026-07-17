import React,{useState} from "react";


import DiseaseTabs from "../components/diseasetabs";

import PredictionForm from "../components/predictionform";

import PredictionResult from "../components/predictionresult";


import {

predictDisease

}

from "../services/predictionservice";




function Predict(){


const [disease,setDisease]=useState(
"diabetes"
);



const [result,setResult]=useState(null);





const predict=async(data)=>{


try{


const res=await predictDisease(

disease,

data

);


setResult(

res.data

);



}

catch(error){


console.log(error);


}


};





return(

<div>


<h1>

AI Disease Prediction

</h1>




<DiseaseTabs

active={disease}

setActive={setDisease}

/>





<PredictionForm


disease={disease}


onPredict={predict}


/>





<PredictionResult

result={result}

/>



</div>


);


}


export default Predict;