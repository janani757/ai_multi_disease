import React from "react";

function DashboardCards({data}){

return(

<div className="dashboard-grid">

<div className="card">
<h3>Patients</h3>
<h1>{data.patients}</h1>
</div>

<div className="card">
<h3>Doctors</h3>
<h1>{data.doctors}</h1>
</div>

<div className="card">
<h3>Appointments</h3>
<h1>{data.appointments}</h1>
</div>

<div className="card">
<h3>Predictions</h3>
<h1>{data.predictions}</h1>
</div>

</div>

);

}

export default DashboardCards;