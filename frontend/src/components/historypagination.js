import React from "react";


function HistoryPagination({

currentPage,

totalPages,

next,

previous

}){


return(

<div>


<button

disabled={currentPage===1}

onClick={previous}

>

Previous

</button>



<span>

 Page {currentPage} / {totalPages}

</span>



<button

disabled={currentPage===totalPages}

onClick={next}

>

Next

</button>


</div>

);


}


export default HistoryPagination;