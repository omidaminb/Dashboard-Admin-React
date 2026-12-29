import React from "react";

const DataManager = ({ children }) => {
  return (
    <div className="d-flex flex-wrap gap-2 justify-content-start w-100">
      <div className="d-flex align-items-center justify-content-start mb-5 gap-2 w-100 ">
        {children}
      </div>
    </div>
  );
};

export default DataManager;
