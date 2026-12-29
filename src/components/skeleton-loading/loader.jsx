import React from "react";
import "./skeleton-loading.css";

const Loader = ({ size = "1px", color = "#6c757d", classes }) => {
  return (
    <span
      className={`loader ${classes}`}
      style={{
        "--color-1": color,
        "--size": size,
      }}
    ></span>
  );
};

export default Loader;
