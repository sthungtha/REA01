import React from "react";

const Header = ({ title }) => {
  return (
    <header style={{ marginBottom: "1rem" }}>
      <h1 style={{ fontSize: "1.8rem", fontWeight: "bold" }}>{title}</h1>
    </header>
  );
};

export default Header;