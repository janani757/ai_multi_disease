import React from "react";

function DoctorPagination({

  currentPage,

  totalPages,

  next,

  previous

}) {

  return (

    <div

      style={{

        marginTop: 20,

        textAlign: "center"

      }}

    >

      <button

        disabled={currentPage === 1}

        onClick={previous}

      >

        Previous

      </button>

      <span

        style={{ margin: "0 15px" }}

      >

        {currentPage} / {totalPages || 1}

      </span>

      <button

        disabled={currentPage >= totalPages}

        onClick={next}

      >

        Next

      </button>

    </div>

  );

}

export default DoctorPagination;