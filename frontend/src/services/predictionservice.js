import api from "./api";


export const predictDisease=(

disease,

data

)=>{


return api.post(

`/predict/${disease}`,

data

);


};