import React from "react";

import {

downloadCSV,

downloadExcel,

downloadPDF

}

from "../services/reportservice";



function Reports(){

return(

<div>

<h1>

Hospital Reports

</h1>

<br/>

<button

onClick={downloadPDF}

>

Download PDF

</button>

<br/><br/>

<button

onClick={downloadCSV}

>

Download CSV

</button>

<br/><br/>

<button

onClick={downloadExcel}

>

Download Excel

</button>

</div>

);

}

export default Reports;