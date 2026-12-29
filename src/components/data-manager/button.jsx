import React from "react";

const Button = ({ onClick, children, classes = "btn-primary" }) => {
  return (
    <a className={`btn fw-bolder ${classes}`} onClick={onClick}>
      {children}
    </a>
  );
};
export default Button;
