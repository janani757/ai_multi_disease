import React,{useEffect,useState} from "react";


import AppointmentForm from "../components/appointmentform";

import AppointmentTable from "../components/appointmenttable";

import AppointmentPagination from "../components/appointmentpagination";


import {

getAppointments,

addAppointment,

updateAppointment,

deleteAppointment

}

from "../services/appointmentservice";




function Appointments(){



const [appointments,setAppointments]=useState([]);

const [filtered,setFiltered]=useState([]);

const [search,setSearch]=useState("");



const [currentPage,setCurrentPage]=useState(1);


const recordsPerPage=5;




useEffect(()=>{

load();

},[]);





const load=async()=>{


const res=await getAppointments();


setAppointments(res.data);

setFiltered(res.data);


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







const searchAppointment=(value)=>{


setSearch(value);



const result=

appointments.filter((a)=>

a.patient_name

.toLowerCase()

.includes(

value.toLowerCase()

)

);



setFiltered(result);


};







const lastIndex=

currentPage*recordsPerPage;



const firstIndex=

lastIndex-recordsPerPage;



const currentAppointments=

filtered.slice(

firstIndex,

lastIndex

);





const totalPages=

Math.ceil(

filtered.length/

recordsPerPage

);




return(

<div>


<h1>
Appointment Management
</h1>




<input

placeholder="Search Patient"

value={search}

onChange={(e)=>

searchAppointment(e.target.value)

}

/>



<br/><br/>




<AppointmentForm

save={save}

/>




<br/>



<AppointmentTable

appointments={currentAppointments}

onDelete={remove}

onStatus={statusUpdate}

/>




<AppointmentPagination

currentPage={currentPage}

totalPages={totalPages || 1}

next={()=>setCurrentPage(currentPage+1)}

previous={()=>setCurrentPage(currentPage-1)}

/>



</div>


);


}


export default Appointments;