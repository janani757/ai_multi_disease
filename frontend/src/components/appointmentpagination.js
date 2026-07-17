import React from "react";

function AppointmentPagination({

  currentPage,

  totalPages,

  next,

  previous

}) {

  return (

    <div
      style={{
        marginTop: "20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px"
      }}
    >

      <button

        onClick={previous}

        disabled={currentPage === 1}

      >

        Previous

      </button>

      <span>

        Page {currentPage} of {totalPages || 1}

      </span>

      <button

        onClick={next}

        disabled={currentPage >= totalPages}

      >

        Next

      </button>

    </div>

  );

}

export default AppointmentPagination;