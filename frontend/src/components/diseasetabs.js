import React from "react";


function DiseaseTabs({

active,

setActive

}){


const diseases=[

"diabetes",

"cardio",

"kidney"

];



return(

<div>


{

diseases.map((d)=>(


<button

key={d}

onClick={()=>setActive(d)}

style={{

margin:"10px",

padding:"10px"

}}

>

{d.toUpperCase()}

</button>


))


}



</div>


);


}


export default DiseaseTabs;