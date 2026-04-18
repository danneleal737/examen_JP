import React from "react";


export const Navbar = ({ setPage }) => {
  return (
    <nav>
      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("about")}>About</button>
    </nav>
  );
};

