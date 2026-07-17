import React,{useEffect,useState} from "react";


import AppointmentForm from "../components/appointmentform";

import AppointmentTable from "../components/appointmenttable";


import {

getAppointments,

addAppointment,

updateAppointment,

deleteAppointment

}

from "../services/appointmentservice";




function Appointments(){


const [appointments,setAppointments]=useState([]);




useEffect(()=>{

load();

},[]);





const load=async()=>{


const res=await getAppointments();


setAppointments(res.data);


};






const save=async(data)=>{


await addAppointment(data);


load();


};






const remove=async(id)=>{


await deleteAppointment(id);


load();


};






const statusUpdate=async(id,status)=>{


await updateAppointment(

id,

{

status

}

);


load();


};





return(

<div>


<h1>
Appointment Management
</h1>



<AppointmentForm

save={save}

/>



<br/>



<AppointmentTable

appointments={appointments}

onDelete={remove}

onStatus={statusUpdate}

/>



</div>


);


}


export default Appointments;