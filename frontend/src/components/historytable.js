import React from "react";


function HistoryTable({

data,

type

}){


return(

<table border="1" width="100%">


<thead>


<tr>


{

type==="prediction"

?

<>

<th>Patient</th>

<th>Disease</th>

<th>Probability</th>

<th>Risk</th>

<th>Date</th>

</>


:

<>

<th>Patient</th>

<th>Doctor</th>

<th>Date</th>

<th>Time</th>

<th>Status</th>

</>


}



</tr>


</thead>




<tbody>


{

data.map((item)=>(


<tr key={item.id}>


{

type==="prediction"

?


<>

<td>
{item.patient}
</td>


<td>
{item.disease}
</td>


<td>
{item.probability}%
</td>


<td>
{item.risk}
</td>


<td>
{item.date}
</td>

</>



:


<>

<td>
{item.patient}
</td>


<td>
{item.doctor}
</td>


<td>
{item.date}
</td>


<td>
{item.time}
</td>


<td>
{item.status}
</td>


</>



}


</tr>


))


}



</tbody>


</table>


);


}


export default HistoryTable;