import React from "react";

function SearchBar({ value, onChange }) {

  return (

    <input

      type="text"

      placeholder="Search Patient..."

      value={value}

      onChange={(e) => onChange(e.target.value)}

      style={{

        width: "300px",

        padding: "10px",

        marginBottom: "20px"

      }}

    />

  );

}

export default SearchBar;